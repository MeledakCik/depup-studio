# AI Skills evidence

These tools run locally from the website root. The deployed page uses the resulting static data. It does not contact a model, install a package or upload user prompts.

## Check the published data

Use Python 3.11+ and ffprobe for the first check. Run the browser checks with Playwright and Chromium available to Node and a local production server at 127.0.0.1 port 3217. No model files or accounts are required for these checks.

```sh
python -B -X utf8 scripts/skill-showcase/verify.py
node scripts/skill-videos/check-practice.cjs
node scripts/skill-showcase/check-templates.cjs
node scripts/skill-showcase/check-guides.cjs
```

The verifier recalculates each skill's metrics, checks the six platform archives against their local digests and validates the 74 worksheets and 74 narrated matching clips. The browser checks cover the four states of each exercise and five prompt presets per skill in both languages.

## Reproduce the run

Use a new working folder outside the repository. Set DEPUP_LAB to its absolute path. Use NumPy, ONNX Runtime 1.32.0 and tokenizers 0.21.4. From the [pinned model revision](https://huggingface.co/Xenova/all-MiniLM-L6-v2/tree/751bff37182d3f1213fa05d7196b954e230abad9), place `onnx/model_quantized.onnx` and `tokenizer.json` in that folder under the names `mini-model_quantized.onnx` and `mini-tokenizer.json`. The evaluator checks both digests before loading them.

1. Run `node scripts/skill-showcase/inputs.cjs` to collect the website examples. Run `python -B -X utf8 scripts/skill-showcase/evaluate.py --check` for archive checks alone.
2. To test discovery, run `python -B -X utf8 scripts/skill-showcase/discovery.py` with Codex CLI available. It uses a temporary home, requests the list of enabled skills and closes the process. No agent task is run. Other hosts have archive checks only.
3. For a data run, use `python -B -X utf8 scripts/skill-showcase/evaluate.py`. For a full refresh, use `node scripts/skill-showcase/record.cjs` instead. It runs the evaluator, repeats the first two queries of each language per skill in a local browser, compares the decisions with the saved results and captures screenshots of each step.
4. For clips, use `python -B -X utf8 scripts/skill-showcase/render.py` on Windows with FFmpeg, pywin32 and the Andika and Zira OneCore voices. The screenshots are held for reading and synthetic narration. They show recorded local ranking results, with edited timing. Use `--resume` only to finish an interrupted render from the same run.
5. Run `python -B -X utf8 scripts/skill-showcase/reports.py` to export worksheets, chapter choices, related examples and original code pairs. It reads the adjacent `deep-research-domain-council-plugin` checkout at commit `47aacee661914cdaf3c27e5255e862a7db9d1099`. The six Python tasks are from the [second v18.1 run](https://github.com/MeledakCik/skill-ai-deepresearch/tree/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/real-task-benchmark/runs/v18.1.0-02). The export reads recorded pass statuses and source files. It does not execute downloaded code.
6. Repeat the checks above. Review differences in outputs before publishing a refreshed run.

## What the scores measure

Each skill has five related inputs in both Indonesian and English. These are the practice goal, a simulation prompt, a use case and the two practice problems. The catalogue ID is the expected match. Some requests could reasonably fit multiple skills. The examples are paired across languages and are drawn from the catalogue itself.

The model ranks 37 precomputed candidates using cosine similarity with the mean of the token embeddings. The two candidate sets contain either names alone or names with descriptions from the v18.4 packages. Runtime covers encoding the query and ranking both sets on the local CPU. Input tokens count the encoded sequence once, including special tokens. Timing varies across machines. Per-skill data is in `public/skill-examples/evidence`.

These scores measure retrieval. They cannot establish the quality of a generated answer, the execution of a full agent workflow or human approval. The on-page finder uses explicit choices independently of these scores.

## Guided discovery and example projects

Run `node scripts/skill-showcase/search.cjs` to check indexed names, the 114 bilingual development examples and the separate 370-input archive against the search snapshot. The development set includes examples used to refine matching and is intended for regression testing. The archive also comes from the catalogue and cannot estimate success on real user queries. The script only writes the snapshot with `--write`. Review the first and top-three counts separately whenever the ranking rules change.

With the server and Chromium set up as above, run `node scripts/skill-showcase/check-guides.cjs` for the guided search, comparison, app handoff and video transcript flows. Run `node scripts/skill-showcase/stories.cjs` to verify the three interactive examples and their sample calculations in both languages at two widths. The examples use simulated data. The browser checks establish how the page behaves. Evaluating an agent’s work requires a separate review.

To refresh the narrated recordings, set DEPUP_LAB to a new temporary folder, run `node scripts/skill-showcase/stories.cjs --capture` followed by `python -B -X utf8 scripts/skill-showcase/story-clips.py` in the Windows narration environment. The clips use screenshots of the tested interface held for the duration of each explanation. Keep the videos, posters, text tracks and story lines together.

## Refresh the skill release

Set `DEPUP_LAB` to an empty working directory. Export the versioned downloads from the skill repository and set `RELEASE` in evaluate.py. Keep `ROUTING_RELEASE` on the release that produced the archived ranking results. These checks use the local Codex CLI for discovery and read the committed guidance from a sibling checkout. No model turn runs.

~~~sh
node scripts/skill-showcase/inputs.cjs
python -B scripts/skill-showcase/evaluate.py --check
python -B scripts/skill-showcase/discovery.py
python -B scripts/skill-showcase/foundation.py ../deep-research-domain-council-plugin 8a37bc2289b973a141625feb1fe2048075ff2e6a
python -B scripts/skill-showcase/verify.py
~~~

The foundation report measures synthetic record checks. The case IDs and action or verification gaps come from the previous model evaluation. Preserve the original clips, rankings and scores until a new evaluation is published.

The current guide import includes the bilingual quick and deep steps and precision.json. The precision figures represent two local routing models. The examples, historical grades, planner checks and routing measurements have distinct denominators. Validate the guide text against the downloadable ZIP and the per-skill ranking totals with verify.py before publication.

The v19 action dashboard reads action-benchmark.json from the same revision. It counts local recommendations on 111 synthetic prompts. No visitor activity is collected. The two native directory layouts contain the same guide text.

## Operational cases

Run `python scripts/skill-showcase/field.py ../deep-research-domain-council-plugin FULL_COMMIT_SHA` to import the reviewed aggregate and platform notes. Run `verify.py` and the browser check after importing. The field report has its own evidence revision. Guide downloads retain their original release revision.
