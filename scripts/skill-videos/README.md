# AI Skills practice materials

The hub and individual guides use local, bilingual files. Normal site builds only need the checked-in assets.

- `public/skill-videos/{id,en}` contains H.264 videos with a synthetic voice, captions and WebP covers. The 37 skill clips in each language illustrate synthetic cases. The two additional clips show the Depup Studio prompt builder and a calculation in JupyterLab with sample data. No video claims to capture an AI run.
- `public/skill-examples/{id,en}` contains a one-page PDF for each case, a workbook with editable inputs and a comparison sheet, and the Jupyter notebook used for the calculation. Put the workbook and notebook in the same directory. Open the notebook with a Python kernel that has openpyxl installed.
- `components/skills/video-scenes.json` supplies the animation renderer, narration and on-page chapters. Each language has three short labels followed by three lines of narration. Use `~` for bilingual diagram values. The two recorded workflows have their own chapter text in `screen-recordings.json`.

## Evidence

The source revision is [47aacee](https://github.com/MeledakCik/skill-ai-deepresearch/tree/47aacee661914cdaf3c27e5255e862a7db9d1099/evals). Each record in `baseline-examples.json` references the original line in `catalog-audit/runs/artifacts-v18.3.0-02/results.jsonl`. Match by case and skill to `recorded-examples.json`. The first 37 answers used the baseline and the next 37 used the skill. English is the source language. The Indonesian text is translated. Grades come from `semantic-grading/runs/v18.4.0-merged/report.json`. One synthetic case per skill, scored by the same model, cannot establish an overall performance advantage.

When changing the pinned evaluation, update both datasets, the outcome records, source links, totals and tests together. Check that both columns and the downloadable reports still refer to the same case.

## Rebuild a simulation

The offline renderer uses the site's React and Lucide packages, its own Canvas dependency, Segoe UI where available, FFmpeg with libx264 and ffprobe. Narration runs on Windows with pywin32 and the Andika and Zira OneCore voices. Reports use PyMuPDF and openpyxl.

```sh
npm ci --prefix scripts/skill-videos
npm run render --prefix scripts/skill-videos -- document-intelligence both
python -X utf8 scripts/skill-videos/narrate.py document-intelligence
python -X utf8 scripts/skill-videos/samples.py
npm run verify --prefix scripts/skill-videos
```

The renderer replaces the video stream and clears the old audio. Always run narration after rendering. Pass `all` to the renderer and omit the arguments to narrate.py to rebuild the full set. The renderer accepts `id`, `en` or `both` and an optional final `preview` for review frames.

## Refresh a screen recording

Use an isolated browser profile, sample files and a clean notebook. Capture the viewport only. For `guide-prompt` select the analyst role, change the task to computing the combined rate in Excel, then generate and review the prompt. For `guide-data` run the three provided cells in order. Verify the outputs of 10 conversions, 100 participants and 10%. Never include personal data, browser chrome or notebook server tokens.

Use three six-second chapters. Export 1152 × 648 at 20 fps, 360 frames, H.264 yuv420p and a matching WebP cover. Run `python -X utf8 scripts/skill-videos/narrate.py guide-prompt guide-data` and the verification command above. Review both languages, captions and chapter jumps at 0, 6 and 12 seconds on a narrow screen. Commit the updated MP4, VTT, covers and text together.
