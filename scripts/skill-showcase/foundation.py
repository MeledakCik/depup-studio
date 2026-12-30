"""Import the checked-in training examples from a specific skill repository commit."""
import json
from pathlib import Path
import subprocess
import sys

DATA = Path(__file__).resolve().parents[2] / "components/skills"


def main(source, ref):
    def git(*args):
        return subprocess.check_output(["git", "-C", source, *args], encoding="utf8").strip()

    revision = git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}")
    date = git("show", "-s", "--format=%cs", revision)
    guides = json.loads(git("show", revision + ":scripts/skill_checks.json"))
    report = json.loads(git("show", revision + ":evals/foundation/report.json"))
    focus = json.loads(git("show", revision + ":scripts/skill_focus.json"))
    precision = json.loads(git("show", revision + ":evals/precision/report.json"))
    benchmark = json.loads(git("show", revision + ":evals/release19/report.json"))
    if benchmark["version"] != report["version"] or benchmark["skills"].keys() != guides.keys():
        raise ValueError("Unmatched action benchmark")
    cases = report.pop("skills")
    if focus.keys() != cases.keys() or precision["version"] != report["version"] or precision["skills"].keys() != cases.keys():
        raise ValueError("Mismatched focus guides or precision report")
    if guides.keys() != cases.keys() or report["controls"] != sum(c["controls"] for c in cases.values()):
        raise ValueError("Guide and report mismatch")
    if report["version"] != json.loads((DATA / "package-audit.json").read_text("utf8"))["release"]:
        raise ValueError("Audit the matching release first")
    records = {}
    for name, check in sorted(guides.items()):
        records[name] = dict(id=check["id"], en=check["verify"], next=check["next"], **cases[name])
        tip = focus[name]
        records[name]["quick"] = dict(id=tip["quick_id"], en=tip["quick"])
        records[name]["deep"] = dict(id=tip["deep_id"], en=tip["deep"])
    data = dict(**report, revision=revision, date=date, skills=records)
    (DATA / "action-benchmark.json").write_text(json.dumps(benchmark, indent=2) + "\n", encoding="utf8")
    (DATA / "precision.json").write_text(json.dumps(precision, indent=2) + "\n", encoding="utf8")
    (DATA / "foundation.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf8")


if __name__ == "__main__":
    main(*sys.argv[1:])
