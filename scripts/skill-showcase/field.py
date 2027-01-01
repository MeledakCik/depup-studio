"""Import only the aggregate report and public platform labels from a pinned Git tree."""
import argparse
import json
from pathlib import Path
import re
import subprocess

DEST = Path(__file__).resolve().parents[2] / "components/skills/field-results.json"


def export(repo, revision):
    if not re.fullmatch("[a-f0-9]{40}", revision):
        raise ValueError("Use the full public revision")
    def read(name):
        return json.loads(subprocess.check_output(
            ["git", "-C", repo, "show", revision + ":evals/" + name + ".json"]))
    data = read("focus19/report")
    if data["cases_sha256"] != read("field19/report")["cases_sha256"]:
        raise ValueError("The previous comparison used a different case set")
    data.update(revision=revision, platforms=read("field19/platforms"), platform_version="19.0.0")
    if len(data["runs"]) != 2 or len(data["platforms"]) != 9 or data["cases"] != 108:
        raise ValueError("Unexpected evaluation scope")
    for run in [*data["runs"], *(r["sql"] for r in data["runs"])]:
        for mode in ("base", "guide"):
            stats = run[mode]
            if stats["attempts"] != data["cases"] or stats["correct"] != sum(stats["by_topic"].values()):
                raise ValueError("Inconsistent evaluation results")
    latest = read("math19/report")
    context = read("math19/context")
    latest["context"] = {k:context[k] for k in ("previous","current")}
    calibration = read("math19/calibration")
    domain = read("math19/domain")
    if latest["cases"] != 504 or latest["previous_version"] != data["version"]:
        raise ValueError("Unexpected arithmetic report")
    for name, item in latest["skills"].items():
        item["capability"] = data["skills"][name]["capability"]
        item["examples"] = [dict(model=row["model"], **row["skills"][name],
                                 invalid=[mode for mode in ("base","guide") if name in row["invalid"][mode]])
                            for row in domain]
    for row in latest["runs"]:
        previous = next(r for r in data["runs"] if r["model"] == row["model"])
        if row["previous"]["guide"] != previous["guide"]["correct"]:
            raise ValueError("Mismatched previous release")
        row["calibration"] = next(r for r in calibration["runs"] if r["model"] == row["model"])
        row["history"] = [previous["previous_guide"], previous["guide"]["correct"], row["split"]["project"]["guide"]["correct"]]
        row["sql"] = previous["sql"]
        # Keep interactive evidence small. The linked JSON includes raw timings per condition.
        for key in ("topic", "language"):
            for pair in row[key].values():
                for mode in ("base", "guide"):
                    pair[mode] = {k: pair[mode][k] for k in ("correct", "cases")}
        for batch in row["batches"]:
            batch["results"] = [r["correct"] for r in batch.pop("runs")]
    latest.update(revision=revision, platforms=data["platforms"], platform_version=data["platform_version"])
    DEST.write_bytes((json.dumps(latest, indent=2, ensure_ascii=False) + "\n").encode())
    counts = read("count19/report")
    counts["revision"] = revision
    for row in counts["runs"]:
        del row["topics"]
        for pair in row["sections"].values():
            for mode in ("base", "guide"):
                stats = pair[mode]
                for name in ("errors", "tokens_per_correct", "per_field"):
                    del stats[name]
    DEST.with_name("count-results.json").write_bytes((json.dumps(counts, indent=2) + "\n").encode())
    overlap = read("overlap19/report")
    overlap["revision"] = revision
    del overlap["topics"]
    overlap["skills"] = {name: {key: values[key] for key in ("long","domain")}
                         for name,values in overlap["skills"].items()}
    DEST.with_name("overlap-results.json").write_bytes((json.dumps(overlap, indent=2) + "\n").encode())


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("repo", type=Path)
    parser.add_argument("revision")
    args = parser.parse_args()
    export(args.repo, args.revision)
