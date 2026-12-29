const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const scenes = require("../../components/skills/video-scenes.json");
const examples = require("../../components/skills/recorded-examples.json");

assert.deepEqual(Object.keys(scenes).sort(), Object.keys(examples).sort());
const fingerprints = new Set();
for (const [key, scene] of Object.entries(scenes)) {
  for (const lang of ["id", "en"]) {
    const file = path.resolve(__dirname, "../../public/skill-videos", lang, key);
    for (const group of [scene.icons, scene.values, ...scene[lang]]) {
      assert.equal(group.length, 3, file);
      assert.ok(group.every(label => label.trim().length > 0), file);
    }
    const poster = fs.readFileSync(file + ".webp");
    assert.equal(poster.toString("ascii", 8, 12), "WEBP", file);
    const bytes = fs.readFileSync(file + ".mp4");
    const metadata = bytes.indexOf("moov");
    assert.ok(metadata > 0 && metadata < bytes.indexOf("mdat"), file);
    const fingerprint = createHash("sha256").update(bytes).digest("hex");
    assert.ok(!fingerprints.has(fingerprint), "Duplicate video " + file);
    fingerprints.add(fingerprint);

    const { streams } = JSON.parse(execFileSync("ffprobe", [
      "-v", "error", "-show_streams", "-of", "json", file + ".mp4",
    ], { windowsHide: true, encoding: "utf8" }));
    assert.equal(streams.length, 1, file);
    const stream = streams[0];
    assert.equal(stream.codec_name, "h264", file);
    assert.equal(stream.pix_fmt, "yuv420p", file);
    assert.equal(Number(stream.duration), 18, file);
    assert.equal(Number(stream.nb_frames), 360, file);
    assert.equal(stream.width, 1152, file);
    assert.equal(stream.height, 648, file);
  }
}
console.log("Verified " + fingerprints.size + " distinct clips and their posters.");
