# AI Skills video demos

The site serves pre-rendered, silent MP4 files and WebP covers from `public/skill-videos/{id,en}`. Each clip illustrates a synthetic case from `components/skills/recorded-examples.json`. Screen layouts, example numbers and interactions are illustrative. The written responses and their source links remain in the Sample result view.

The animation renderer and the on-page chapters share `components/skills/video-scenes.json`. For each skill, the three scenes describe the problem, the action and the check. The language arrays contain short labels followed by the chapter titles. Use `~` between Indonesian and English variants of a diagram value. Review both languages on a phone-sized screen.

## Updating an animation

Install the site packages from the repository root. The offline renderer uses the site's React and Lucide packages, its own Canvas dependency, the Segoe UI font where available, and FFmpeg with libx264 and ffprobe on the system path. Normal Next.js builds only need the committed assets.

```sh
npm ci --prefix scripts/skill-videos
npm run render --prefix scripts/skill-videos -- document-intelligence both
npm run verify --prefix scripts/skill-videos
```

Replace the skill ID with `all` to render the whole catalog. Use `id` or `en` instead of `both` for one language. Add `preview` as the final argument to export three review frames to the system temporary folder. Commit the updated text, MP4 files and covers together. Check chapter jumps at 0, 6 and 12 seconds, full-screen playback and the text alternative before publishing.
