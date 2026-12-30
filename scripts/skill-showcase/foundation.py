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
    cases = report.pop("skills")
    if guides.keys() != cases.keys() or report["controls"] != sum(c["controls"] for c in cases.values()):
        raise ValueError("Guide and report mismatch")
    if report["version"] != json.loads((DATA / "package-audit.json").read_text("utf8"))["release"]:
        raise ValueError("Audit the matching release first")
    records = {}
    for name, check in sorted(guides.items()):
        records[name] = dict(id=check["id"], en=check["verify"], next=check["next"], **cases[name])
    data = dict(**report, revision=revision, date=date, skills=records)
    (DATA / "foundation.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf8")


if __name__ == "__main__":
    main(*sys.argv[1:])
