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
            ["git", "-C", repo, "show", revision + ":evals/field19/" + name + ".json"]))
    data = read("report")
    data.update(revision=revision, platforms=read("platforms"))
    if len(data["runs"]) != 2 or len(data["platforms"]) != 9 or data["cases"] != 108:
        raise ValueError("Unexpected evaluation scope")
    for run in [*data["runs"], data["sql"]]:
        for mode in ("base", "guide"):
            stats = run[mode]
            if stats["attempts"] != data["cases"] or stats["correct"] != sum(stats["by_topic"].values()):
                raise ValueError("Inconsistent evaluation results")
    DEST.write_bytes((json.dumps(data, indent=2, ensure_ascii=False) + "\n").encode())


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("repo", type=Path)
    parser.add_argument("revision")
    args = parser.parse_args()
    export(args.repo, args.revision)
