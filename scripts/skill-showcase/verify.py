"""Verify checked-in evidence and matching clips offline. Requires Python 3.11+ and ffprobe."""
from concurrent.futures import ThreadPoolExecutor
from html import escape
import hashlib
import json
from pathlib import Path
import statistics
import subprocess
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "components" / "skills"
EXAMPLES = ROOT / "public" / "skill-examples"


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def verify_packages(keys):
    packages = load(DATA / "package-audit.json")
    bundles = packages["packages"]
    assert set(bundles) == {"claude", "codex", "gemini", "opencode", "hermes", "copilot"}
    folder = ROOT / "public" / "skill-downloads" / packages["release"]
    digests = load(folder / "sha256.json")
    foundation = load(DATA / "foundation.json")
    assert foundation["version"] == packages["release"]
    field = load(DATA / "field-results.json")
    assert len(set(row["name"] for row in field["platforms"])) == 9
    assert len(field["runs"]) == 2 and len(field["revision"]) == 40
    assert field["revision"] == foundation["revision"] and field["version"] == "19.2.0"
    counts = load(DATA / "count-results.json")
    assert counts["revision"] == foundation["revision"] and counts["version"] == "19.3.0"
    overlap = load(DATA / "overlap-results.json")
    assert overlap["revision"] == foundation["revision"] and overlap["version"] == packages["release"]
    assert overlap["model"] == "gpt-6-luna" and overlap["effort"] == "high"
    assert overlap["skills"].keys() == keys.keys()
    study = overlap["sections"]
    assert overlap["follow_up"]["batch"] == study["long"]["guide"]
    assert overlap["follow_up"]["single"]["cases"] == 37
    for name, n in {"main":504, "project":108, "fresh":74, "domain":37, "membership":37,
                    "limits":37, "triple":37, "regions":37, "long":37}.items():
        pair = study[name]
        assert pair["guide"]["correct"] - pair["base"]["correct"] == pair["gains"] - pair["losses"]
        for mode in ("base","guide"):
            result = pair[mode]
            assert result["cases"] == n
            assert result["correct"] * 3 <= result["fields"] == sum(result["per_field"]) <= n * 3
            if name in ("domain","long"):
                assert result["correct"] == sum(r[name][mode] == 3 for r in overlap["skills"].values())
            if name == "fresh":
                assert result["correct"] == sum(study[t][mode]["correct"] for t in ("triple","regions"))
    for condition in ("text", "schema"):
        assert overlap["schema_test"][condition]["cases"] == 37
    assert [run["effort"] for run in counts["runs"]] == ["high", "low"]
    for run in counts["runs"]:
        assert run["skills"].keys() == keys.keys()
        sections = run["sections"]
        for name, pair in sections.items():
            assert pair["guide"]["correct"] - pair["base"]["correct"] == pair["gains"] - pair["losses"]
            for mode in ("base", "guide"):
                data = pair[mode]
                assert 0 <= data["valid"] <= data["batches"] - data["rejected"]
                assert data["correct"] * 3 <= data["fields"] <= 3 * data["cases"]
                if name in ("domain", "membership", "limits"):
                    assert data["cases"] == 37
                    assert data["correct"] == sum(row[name][mode] == 3 for row in run["skills"].values())
                if name == "main":
                    assert data["cases"] == 504 and data["batches"] == 45
                if name == "new":
                    assert data["cases"] == 74 and data["batches"] == 10
    for name, row in counts["follow_up"].items():
        assert row["single"]["cases"] == row["single"]["batches"] == 37
        assert row["batch"]["correct"] == counts["runs"][1]["sections"][name]["guide"]["correct"]
    assert field["skills"].keys() == keys.keys() and len(keys) == 37
    assert field["checks"] == sum(r["checks"] for r in field["skills"].values()) == 1110
    assert field["fields"] == field["cases"] * 3 == 1512
    for item in field["skills"].values():
        assert item["manual"] == 19 and len(item["examples"]) == 2
        assert all(0 <= example[k] <= 3 for example in item["examples"] for k in ("guide", "base"))
    assert field["medium"]["project"]["guide"]["cases"] == 108
    helpers = {"scripts/" + name + ".py" for name in ("task_plan", "tool_policy", "number_check", "mental_math", "counting")}
    for series in [r["sql"] for r in field["runs"]]:
        for mode in ("guide", "base"):
            row = series[mode]
            assert row["attempts"] == 108
            assert row["correct"] == sum(row["by_topic"].values())
            assert len(row["by_topic"]) == 6 and all(0 <= n <= 18 for n in row["by_topic"].values())
    for series in field["runs"]:
        assert series["calibration"]["attempts"] == 72 and len(series["topic"]) == 17
        assert [s["size"] for s in series["batches"]] == [1, 3, 5, 9, 12]
        for scope in [series["overall"], *series["split"].values()]:
            assert scope["gains"] - scope["losses"] == scope["guide"]["correct"] - scope["base"]["correct"]
            for row in [scope["guide"], scope["base"]]:
                assert row["correct"] + sum(row["errors"].values()) == row["cases"]
                assert row["correct"] * 3 <= sum(row["per_field"]) == row["fields"] <= row["cases"] * 3
        for mode in ("guide", "base"):
            for grouping in ("topic", "split", "language"):
                assert sum(s[mode]["cases"] for s in series[grouping].values()) == field["cases"]
                assert sum(s[mode]["correct"] for s in series[grouping].values()) == series["overall"][mode]["correct"]
    actions = load(DATA / "action-benchmark.json")
    assert actions["version"] == packages["release"] and actions["skills"].keys() == keys.keys()
    assert len(actions["runs"]) == 8 and actions["tasks"] >= 100
    for series in ("base", "guided"):
        runs = [r for r in actions["runs"] if r["condition"] == series]
        assert len(runs) == 4 and sum(r["first"] for r in runs) == sum(v[series] for v in actions["skills"].values())
        assert all(0 <= r["first"] <= r["top3"] <= actions["tasks"] for r in runs)
    assert sum(v["selected"] for v in actions["skills"].values()) == actions["tasks"] * 4
    precision = load(DATA / "precision.json")
    assert precision["version"] == packages["release"] and precision["skills"].keys() == keys.keys()
    assert sum(precision["planner"].values()) == precision["scenarios"]
    for model, result in precision["models"].items():
        for mode, overall in result["groups"]["all"].items():
            assert overall["attempts"] == precision["scenarios"]
            assert overall["first"] == sum(row["routing"][model][mode] for row in precision["skills"].values())
            assert overall["first"] <= overall["top3"] <= overall["attempts"]
    previous = load(ROOT / "lib/skill-evidence.json")
    assert foundation["skills"].keys() == keys.keys() == previous.keys()
    assert sum(row["controls"] for row in foundation["skills"].values()) == foundation["controls"]
    assert set(digests) == {key + ".zip" for key in keys} | {"platform-" + host + ".zip" for host in bundles}
    for key, check in foundation["skills"].items():
        assert (check["case"], check["prior"]) == (previous[key]["case"], previous[key]["outcome"])
        assert (check["prior"] == "pass") == (not check["gaps"])
        assert set(check["gaps"]) <= {"action", "verification"}
        archive = folder / (key + ".zip")
        with archive.open("rb") as stream:
            assert hashlib.file_digest(stream, "sha256").hexdigest() == digests[archive.name]
        with ZipFile(archive) as z:
            assert helpers <= set(z.namelist())
            assert z.testzip() is None and "LICENSE" in z.namelist()
            doc = z.read("skills/" + key + "/SKILL.md").decode("utf-8-sig")
            assert field["skills"][key]["cue"] in doc
            assert "skills/" + key + "/references/math.md" in z.namelist()
            for depth in ("quick", "deep"):
                assert check[depth]["id"].strip() and check[depth]["en"] in doc
            assert check["en"] in doc and check["id"].strip() and check["next"] in keys
            assert 'version: "' + packages["release"] + '"' in doc
            if key in ("mcp-workspace", "token-efficiency"):
                assert "skills/" + key + "/scripts/task_plan.py" in z.namelist()
    for host, names in bundles.items():
        assert sorted(names) == sorted(keys)
        archive = folder / ("platform-" + host + ".zip")
        with archive.open("rb") as stream:
            assert hashlib.file_digest(stream, "sha256").hexdigest() == digests[archive.name]
        with ZipFile(archive) as z:
            assert helpers <= set(z.namelist())
            assert z.testzip() is None
            for key in keys:
                name = "council-hermes-agent" if (host, key) == ("hermes", "hermes-agent") else key
                prefix = {"copilot": ".github/", "opencode": ".opencode/", "gemini": ".gemini/"}.get(host, "")
                doc = z.read(prefix + "skills/" + name + "/SKILL.md").decode("utf-8-sig").replace("\r", "")
                assert "name: " + name + "\n" in doc and "description:" in doc
                assert foundation["skills"][key]["en"] in doc
                assert 'version: "' + packages["release"] + '"' in doc
    discovery = load(DATA / "discovery.json")
    assert discovery["release"] == packages["release"]
    assert sorted(keys) == discovery["skills"] and discovery["version"].startswith("codex-cli ")


def verify_film(task):
    key, lang, hits = task
    clip = ROOT / "public" / "skill-videos" / lang / "matching" / (key + ".mp4")
    metadata = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-of", "json", "-show_streams", "-show_format", str(clip)
    ]))
    assert abs(float(metadata["format"]["duration"]) - 18) < .1, clip
    assert {s["codec_name"] for s in metadata["streams"]} == {"aac", "h264"}, clip
    assert clip.with_suffix(".webp").read_bytes()[8:12] == b"WEBP"
    vtt = clip.with_suffix(".vtt").read_text("utf8")
    assert vtt.startswith("WEBVTT") and vtt.count("-->") == 3
    starts = {"id": ["Kedua pilihan pertama meleset", "Satu dari dua", "Kedua pilihan pertama sesuai"],
              "en": ["Both first choices missed", "One out of two", "Both first choices matched"]}
    assert starts[lang][hits] in vtt, clip


def main():
    if not __debug__:
        raise SystemExit("Please run with Python assertions enabled.")
    films = []
    inputs = load(DATA / "practice.json")
    summary = load(DATA / "model-audit.json")
    choices = load(DATA / "film-matches.json")
    goals = load(DATA / "template-goals.json")
    assert len(inputs) == 37 and inputs.keys() == summary["skills"].keys() == choices.keys() == goals.keys()
    verify_packages(inputs)
    for key, record in summary["skills"].items():
        report = load(EXAMPLES / "evidence" / (key + ".json"))
        assert report["skill"] == key and report["date"] == summary["date"] and report["model"] == summary["model"]
        rows = report["rows"]
        assert len(rows) == 10 and all(r["ms"] > 0 and r["tokens"] > 0 for r in rows)
        assert all(len(set(r[k])) == 3 and set(r[k]) <= inputs.keys() for k in ("base","scope") for r in rows)
        assert report["metrics"] == record == dict(
            base=sum(r["base"][0] == key for r in rows),
            scope=sum(r["scope"][0] == key for r in rows),
            top3=sum(key in r["scope"] for r in rows),
            id=sum(r["lang"] == "id" and r["scope"][0] == key for r in rows),
            ms=round(statistics.median(r["ms"] for r in rows), 2),
            tokens=sum(r["tokens"] for r in rows),
        ), key
        for lang in ("id", "en"):
            localized = [r for r in rows if r["lang"] == lang]
            assert [r["case"] for r in localized] == [1, 2, 3, 4, 5]
            assert len({r["query"] for r in localized}) == 5
            assert goals[key][lang] == localized[2]["query"]
            assert choices[key][lang] == [r["scope"][0] for r in localized[:2]]
            films.append((key, lang, choices[key][lang].count(key)))
            html = (EXAMPLES / lang / (key + ".html")).read_text("utf8")
            assert "<script" not in html and html.count('type="checkbox"') == 2
            assert all(escape(r["query"]) in html for r in localized)
    code = load(DATA / "tested-code.json")
    assert len(code) == 6 and all(s["skill"] in inputs and s["before"] and s["after"] and s["tests"]
                                  and s["checks"] == ["pass", "pass"] for s in code)
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(verify_film, films))
    walkthroughs = load(DATA / "story-lines.json")
    assert len(walkthroughs) == 3
    for key, scripts in walkthroughs.items():
        for lang in ("id", "en"):
            clip = ROOT / "public" / "skill-videos" / lang / "story" / (key + ".mp4")
            probe = json.loads(subprocess.check_output([
                "ffprobe", "-v", "error", "-of", "json", "-show_streams", "-show_format", str(clip)
            ]))
            assert abs(float(probe["format"]["duration"]) - 18) < .1, clip
            assert {s["codec_name"] for s in probe["streams"]} == {"aac", "h264"}
            assert clip.with_suffix(".webp").read_bytes()[8:12] == b"WEBP"
            captions = clip.with_suffix(".vtt").read_text("utf8")
            assert captions.count("-->") == 3 and all(line in captions for line in scripts[lang])
    print("Six interactive example videos verified.")
    print("43 archives, 37 skills, 370 queries, 74 worksheets, 74 narrated clips and 6 code pairs verified.")
    print({k: sum(row[k] for row in summary["skills"].values()) for k in ("base", "scope", "top3", "id")})


if __name__ == "__main__":
    main()
