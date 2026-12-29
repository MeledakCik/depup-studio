const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const scenes = require("../../components/skills/video-scenes.json");
const examples = require("../../components/skills/recorded-examples.json");

assert.deepEqual(Object.keys(scenes).sort(), Object.keys(examples).sort());
const recordings = require("../../components/skills/screen-recordings.json");
const baseline = require("../../components/skills/baseline-examples.json");
const scores = require("../../lib/skill-evidence.json");
assert.deepEqual(Object.keys(scenes).sort(), Object.keys(baseline).sort());
const ranks = ["fail", "partial", "pass"];
const pairs = Object.keys(scenes).map(key => {
  const before = ranks.indexOf(baseline[key].outcome);
  const after = ranks.indexOf(scores[key].outcome);
  assert.ok(before >= 0 && after >= 0 && examples[key].line === baseline[key].line + 37, key);
  return Math.sign(after - before);
});
assert.deepEqual([1, 0, -1].map(sign => pairs.filter(n => n === sign).length), [5, 27, 5]);
for (const lang of ["id", "en"]) {
  const dir = path.resolve(__dirname, "../../public/skill-examples", lang);
  const notebook = JSON.parse(fs.readFileSync(path.join(dir, "BI-" + lang + ".ipynb"), "utf8"));
  assert.equal(notebook.cells.length, 3);
  assert.ok(notebook.cells.every(cell => !cell.outputs.length && cell.execution_count === null));
  assert.equal(fs.readFileSync(path.join(dir, "depup-skills.xlsx")).toString("ascii", 0, 2), "PK");
}
const fingerprints = new Set();
for (const [key, scene] of Object.entries({ ...scenes, ...recordings })) {
  for (const lang of ["id", "en"]) {
    const file = path.resolve(__dirname, "../../public/skill-videos", lang, key);
    if (examples[key]) {
      const report = path.resolve(__dirname, "../../public/skill-examples", lang, key + ".pdf");
      assert.equal(fs.readFileSync(report).toString("ascii", 0, 5), "%PDF-", key);
    }
    const groups = examples[key] ? [scene.icons, scene.values, ...scene[lang]] : scene[lang];
    for (const group of groups) {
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
    assert.equal(streams.length, 2, file);
    assert.equal(streams[1].codec_name, "aac", file);
    assert.equal(streams[1].tags.language, lang === "id" ? "ind" : "eng", file);
    assert.ok(Math.abs(Number(streams[1].duration) - 18) < 0.1, file);
    const captions = fs.readFileSync(file + ".vtt", "utf8").trim().split(/\r?\n\r?\n/);
    assert.equal(captions.shift(), "WEBVTT");
    assert.deepEqual(captions.map(cue => cue.split(/\r?\n/)[1]), scene[lang][1], file);
    const pcm = execFileSync("ffmpeg", [
      "-v", "error", "-i", file + ".mp4", "-vn", "-ac", "1", "-ar", "8000", "-f", "s16le", "-",
    ], { windowsHide: true });
    for (let beat = 0; beat < 3; beat++) {
      const start = beat * 6 * 16000;
      let voiced = 0;
      for (let i = start; i < start + 5.9 * 16000; i += 2) {
        if (Math.abs(pcm.readInt16LE(i)) > 300) voiced++;
      }
      assert.ok(voiced > 3000, file + " quiet chapter " + beat);
    }
    const stream = streams[0];
    assert.equal(stream.codec_name, "h264", file);
    assert.equal(stream.pix_fmt, "yuv420p", file);
    assert.equal(Number(stream.duration), 18, file);
    assert.equal(Number(stream.nb_frames), 360, file);
    assert.equal(stream.width, 1152, file);
    assert.equal(stream.height, 648, file);
  }
}
console.log("Verified " + fingerprints.size + " distinct narrated clips, captions, posters and paired results.");

const practice = require("../../components/skills/practice.json");
const tutorial = require("../../components/skills/tutorial-lines.json");
const history = require("../../components/skills/skill-history.json");
for (const collection of [practice, history]) assert.deepEqual(Object.keys(collection).sort(), Object.keys(scenes).sort());
for (const key of Object.keys(scenes)) {
  assert.ok(history[key].length && history[key].every(([sha]) => /^[a-f0-9]{40}$/.test(sha)));
  for (const lang of ["id","en"]) {
    let demo;
    for (const type of ["practice", "tutorial"]) {
      const file = path.resolve(__dirname, "../../public/skill-videos", lang, type, key);
      const seconds = type === "tutorial" ? 128 : 48;
      const captions = fs.readFileSync(file + ".vtt", "utf8").trim().split(/\r?\n\r?\n/).slice(1);
      assert.equal(captions.length, seconds / 8, file);
      const lines = captions.map(cue => cue.split(/\r?\n/)[1]);
      assert.equal(lines[1], practice[key][lang][2], file);
      assert.equal(lines[3], practice[key][lang][4], file);
      if (demo) assert.deepEqual(lines, [...demo, ...tutorial[lang]], file);
      else demo = lines;
      assert.equal(fs.readFileSync(file + ".webp").toString("ascii", 8, 12), "WEBP", file);
      const bytes = fs.readFileSync(file + ".mp4");
      assert.ok(bytes.indexOf("moov") > 0 && bytes.indexOf("moov") < bytes.indexOf("mdat"),file);
      const fingerprint = createHash("sha256").update(bytes).digest("hex");
      assert.ok(!fingerprints.has(fingerprint), file);
      fingerprints.add(fingerprint);
      const { streams: [video, audio] } = JSON.parse(execFileSync("ffprobe", [
        "-v", "error", "-show_streams", "-of", "json", file + ".mp4",
      ], { windowsHide:true, encoding:"utf8" }));
      assert.deepEqual([video.width,video.height,video.codec_name,video.pix_fmt,+video.duration,+video.nb_frames],
        [1024,576,"h264","yuv420p",seconds,10*seconds],file);
      assert.equal(audio.tags.language,lang === "id" ? "ind" : "eng",file);
      assert.ok(audio.codec_name === "aac" && Math.abs(+audio.duration-seconds) < .1,file);
      const pcm = execFileSync("ffmpeg",["-v","error","-i",file+".mp4","-vn","-ac","1","-ar","8000","-f","s16le","-"],
        {windowsHide:true,maxBuffer:3000000});
      for (let t=0; t<seconds; t+=8) {
        let voiced=0;
        for (let i=t*16000; i<(t+7.9)*16000; i+=2) if (Math.abs(pcm.readInt16LE(i)) > 300) voiced++;
        assert.ok(voiced>2400,file+" silent chapter "+t);
      }
    }
  }
}
console.log("Verified " + fingerprints.size + " distinct narrated clips across both languages.");
