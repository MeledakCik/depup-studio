"use client";

import Link from "next/link";
import { useId, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Play, X } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import stories from "./story-lines.json";
import practice from "./practice.json";
import recordings from "./screen-recordings.json";
import matches from "./film-matches.json";
import scenes from "./video-scenes.json";
import examples from "./recorded-examples.json";
import { SkillExample } from "./SkillExamples";

type Clip = { skill: SkillId; lang: Lang };
type Recording = keyof typeof recordings;
export type Edition = "preview" | "practice" | "tutorial" | "matching";

export function Player({ lang, skill, recording, edition = "preview", startOpen = false }: Clip & { edition?: Edition | "story"; recording?: Recording; startOpen?: boolean }) {
  const id = lang === "id";
  const name = recording ? (recording === "guide-data" ? "JupyterLab" : "Depup Studio") : catalog.find(item => item.id === skill)!.name;
  const source = "/skill-videos/" + lang + "/" + (recording ?? (edition === "preview" ? skill : edition + "/" + skill));
  const [active, setActive] = useState(-1);
  const [failed, setFailed] = useState(false);
  const movie = useRef<HTMLVideoElement>(null);
  const transcript = useId();
  const matching = edition === "matching";
  const story = edition === "story";
  const extended = edition === "practice" || edition === "tutorial";
  const [resume, setResume] = useState(0);
  const full = edition === "tutorial";
  const [topic, first, , second] = practice[skill][lang];
  const times = full ? [0, 16, 32, 48, 80, 112] : extended ? [0, 16, 32] : [0, 6, 12];
  const labels = matching ? (id ? ["Masukan", "Peringkat", "Kesimpulan"] : ["Input", "Ranking", "Verdict"]) : recording ? recordings[recording][lang][0] : extended ?
    (id ? ["Tugas", "Langkah pertama", "Hasil", "Prompt", "Pemasangan", "Evaluasi"] : ["Task", "First step", "Result", "Prompt", "Setup", "Evaluation"])
    : id ? ["Kasus", "Tindakan", "Pemeriksaan"] : ["Scenario", "Action", "Verification"];
  const choices = matches[skill][lang].map(key => catalog.find(item => item.id === key)!.name);
  const descriptions = story ? stories[skill as keyof typeof stories][lang] : matching ? (id ? [
    "Target untuk dua contoh tugas adalah " + name + ".",
    "Pilihan model pada tugas pertama — " + choices[0],
    "Pilihan model pada tugas kedua — " + choices[1],
  ] : [
    "The target for both examples is " + name + ".",
    "Model pick for the first task — " + choices[0],
    "Model pick for the second task — " + choices[1],
  ]) : extended ? [topic, first, second, ...(id ? ["Sesuaikan instruksi", "Uji di aplikasi Anda", "Periksa bukti"] :
    ["Customize instructions", "Test in your app", "Inspect evidence"])].slice(0, times.length)
    : (recording ? recordings[recording] : scenes[skill])[lang][1];
  const duration = full ? 128 : extended ? 48 : 18;
  const stamp = (seconds: number) => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  const [speed, setSpeed] = useState(1);
  const [lines, setLines] = useState<{start:number; end:number; text:string}[]>([]);
  const [position,setPosition] = useState(-1);
  async function transcriptText() {
    try {
      const response = await fetch(source + ".vtt");
      if (!response.ok) throw new Error();
      const cueTime = (value: string) => value.split(":").reduce((n, part) => n*60 + Number(part), 0);
      const cues = (await response.text()).trim().split(/\r?\n\r?\n/).slice(1).map(cue => {
        const [range,...words] = cue.split(/\r?\n/);
        const [start,end] = range.split(" --> ").map(cueTime);
        return { start, end, text:words.join(" ") };
      }).filter(cue => cue.start >= 0 && cue.end > cue.start);
      if (!cues.length) throw new Error();
      setLines(cues);
    } catch {
      setLines([{start:-1,end:-1,text:id ? "Transkrip belum bisa dimuat. Buka berkas takarir." : "Transcript unavailable. Open the caption file."}]);
    }
  }
  const prompt = [
    (id ? "Gunakan " : "Use ") + name + " (" + skill + ").",
    examples[skill][lang][0],
    id ? "Usulkan satu tindakan dan jelaskan cara memeriksa hasilnya. Sebutkan informasi yang masih kurang. Ini simulasi. Jangan pakai alat atau mengubah data." :
      "Suggest one action and explain how to check its result. Identify any missing information. This is a simulation. Do not use tools or change data.",
  ].join("\n");

  function play(index: number, offset = times[index]) {
    const el = movie.current;
    if (!el || failed) return;
    // A poster is enough until the user presses play or picks a chapter.
    if (!el.hasAttribute("src")) el.src = source + ".mp4";
    el.currentTime = offset;
    el.defaultPlaybackRate = speed;
    el.playbackRate = speed;
    setActive(index);
    el.play().catch(error => {
      if (error.name === "NotSupportedError") setFailed(true);
      // Native controls remain available if the browser requires another tap.
    });
  }

  useEffect(() => {
    const el = movie.current!;
    const key = "depup.video." + source;
    let previous = 0;
    try {
      previous = Number(localStorage.getItem(key));
      if (previous >= 2 && previous < duration - 1) setResume(Math.floor(previous));
    } catch { /* Playback works without storage. */ }
    function remember() {
      if (!el.hasAttribute("src") || !el.played.length) return;
      const at = Math.floor(el.currentTime);
      if (previous === at) return;
      previous = at;
      try {
        if (at >= 2 && at < duration - 1) localStorage.setItem(key, String(at));
        else localStorage.removeItem(key);
      } catch { /* Storage is optional. */ }
    }
    if (startOpen) play(0);
    el.addEventListener("pause", remember);
    el.addEventListener("ended", remember);
    window.addEventListener("pagehide", remember);
    return () => {
      remember();
      el.pause();
      el.removeEventListener("pause", remember);
      el.removeEventListener("ended", remember);
      window.removeEventListener("pagehide", remember);
    };
  }, [startOpen, source, duration]);

  return <figure className="skill-film">
    <div className="film-window">
      <video ref={movie} width={1152} height={648} controls={active >= 0} preload="none" playsInline
        poster={source + ".webp"} aria-label={(matching ? (id ? "Pencocokan model lokal " : "Local model matching for ") : recording || story || extended ? (id ? "Rekaman layar " : "Screen recording of ") : id ? "Simulasi " : "Simulation of ") + name} aria-describedby={transcript}
        onPlay={event => {
          // Only the requested demo should keep playing when opening the catalog dialog.
          document.querySelectorAll<HTMLVideoElement>(".skill-film video").forEach(other => {
            if (event.currentTarget !== other) other.pause();
          });
        }}
        onTimeUpdate={event => {
          const t = event.currentTarget.currentTime;
          setActive(times.filter(time => time <= t).length - 1);
          setPosition(t);
        }}
        onError={() => setFailed(true)}>
        <track kind="captions" srcLang={lang} label={id ? "Bahasa Indonesia" : "English"} src={source + ".vtt"} />
      </video>
      {active < 0 && !failed && <button type="button" className="film-play"
        aria-label={(id ? "Putar video " : "Play video for ") + name} onClick={() => { play(0); movie.current?.focus(); }}>
        <span><Play size={17} fill="currentColor" aria-hidden />{id ? "Putar video" : "Play video"} <time dateTime={"PT" + duration + "S"}>{stamp(duration)}</time></span>
      </button>}
      {failed && <p className="film-error" role="status">{id ? "Video belum bisa diputar. Baca ringkasan atau unduh berkas MP4." : "Playback is unavailable. Read the summary or download the MP4."}</p>}
    </div>
    <figcaption className="film-script" id={transcript}>
      {resume > 0 && active < 0 && !failed && <button type="button" className="skill-inline resume-film" onClick={() => {
        play(times.filter(time => time <= resume).length - 1, resume);
        movie.current?.focus();
      }}><Play size={15}/>{id ? "Lanjutkan dari " : "Resume from "}{stamp(resume)}</button>}
      <div className="film-heading">
        <strong>{id ? "Bagian video" : "Video chapters"}</strong>
        <a href={source + ".mp4"} download aria-label={(id ? "Unduh video " : "Download video for ") + name}>
          <Download size={15} aria-hidden /> MP4</a>
      </div>
      {descriptions.map((description, index) =>
        <button type="button" key={index} className="film-beat" disabled={failed}
          aria-current={active === index ? "step" : undefined} onClick={() => play(index)}>
          <span><time dateTime={"PT" + times[index] + "S"}>{stamp(times[index])}</time>{labels[index]}</span>
          {description}
        </button>)}
      <div className="movie-speed" role="group" aria-label={id ? "Kecepatan" : "Playback speed"}>
        {[.75, 1, 1.25, 1.5, 2].map(rate => <button key={rate} type="button" aria-pressed={rate === speed} onClick={() => {
          setSpeed(rate);
          if (movie.current) movie.current.playbackRate = movie.current.defaultPlaybackRate = rate;
        }}>{rate}×</button>)}
      </div>
      <small>{story ? (id ? "Rekaman demonstrasi dengan data contoh" : "Demonstration using sample data") : matching ? (id ? "Cuplikan layar uji model lokal · Hanya mengukur pemilihan skill" : "Local model test captured on screen · Measures skill selection only") : extended ? (id ? "Rekaman latihan Depup Studio dengan data contoh" : "Screen capture of Depup Studio practice with sample data") : recording ? (id ? "Rekaman layar" : "Screen recording") : (id ? "Simulasi kasus uji" : "Test case simulation")} · {id ? "Narasi sintetis dan takarir Indonesia" : "Synthetic narration and English captions"}</small>
      {matching && <a className="skill-inline" download href={"/skill-examples/evidence/" + skill + ".json"}>
        <Download size={15} />{id ? "Data kedua tugas dan delapan contoh lain" : "Both tasks and eight more examples"} · JSON</a>}
      <details className="film-prompt film-transcript" onToggle={e => {
        if (e.currentTarget.open && !lines.length) void transcriptText();
      }}><summary>{id ? "Baca transkrip" : "Read transcript"}</summary>
        <ol>{lines.map(({start,end,text},index) => <li key={index}>
          {start < 0 ? text : <button type="button" disabled={failed} aria-current={position >= start && position < end ? "time" : undefined}
            onClick={()=>play(times.filter(t=>t<=start).length-1,start)}>
            <time>{stamp(start)}</time><span>{text}</span>
          </button>}
        </li>)}</ol>
        <a className="skill-inline" download href={source + ".vtt"}>{id ? "Unduh takarir" : "Download captions"} · VTT</a>
      </details>
      {!story && !matching && !recording && !extended && <details className="film-prompt">
        <summary>{id ? "Coba kasus ini dengan prompt" : "Try this case with a prompt"}</summary>
        <SkillExample lang={lang} title={id ? "Prompt simulasi" : "Simulation prompt"} prompt={prompt} />
      </details>}
    </figcaption>
  </figure>;
}

export function SkillDemos({ lang, showRoles }: { lang: Lang; showRoles: () => void }) {
  const id = lang === "id";
  const [selected, setSelected] = useState<Recording>("guide-prompt");
  const notebook = selected === "guide-data";
  const files = "/skill-examples/" + lang + "/";
  return <section id="demos" className="skill-width skill-section skill-demos" aria-labelledby="demos-heading">
    <h2 id="demos-heading">{id ? "Lihat praktiknya di layar" : "Watch the workflow on screen"}</h2>
    <p>{id ? "Dua rekaman dengan data contoh. Ikuti cara menyiapkan instruksi di Depup Studio, lalu cek sendiri perhitungan konversi di JupyterLab." :
      "Two screen recordings with sample data. Prepare instructions in Depup Studio, then check a conversion rate yourself in JupyterLab."}</p>
    <div className="demo-switch" role="group" aria-label={id ? "Pilih rekaman" : "Choose a recording"}>
      <button type="button" aria-pressed={!notebook} onClick={() => setSelected("guide-prompt")}>{id ? "Susun prompt" : "Build a prompt"}</button>
      <button type="button" aria-pressed={notebook} onClick={() => setSelected("guide-data")}>{id ? "Cek tingkat konversi" : "Check the conversion rate"}</button>
    </div>
    <Player key={lang + selected} lang={lang} skill="business-intelligence" recording={selected} />
    <div className="film-links">
      {notebook ? <>
        <a download className="skill-inline" href={files + "depup-skills.xlsx"}><Download size={16} />{id ? "Data latihan" : "Practice data"} · XLSX</a>
        <a download className="skill-inline" href={files + "BI-" + lang + ".ipynb"}><Download size={16} />JupyterLab · IPYNB</a>
        <small>{id ? "Simpan kedua berkas di folder yang sama. Buka notebook dengan Python dan openpyxl." : "Save both files in the same folder. Open the notebook with Python and openpyxl."}</small>
      </> : <a href="#start" className="skill-inline" onClick={showRoles}>{id ? "Coba pilih profesi Anda" : "Try choosing your role"} <ArrowUpRight size={16} /></a>}
    </div>
  </section>;
}

export function SkillVideo({ startOpen = false, initial = "preview", ...props }: Clip & { startOpen?: boolean; initial?: Edition }) {
  const [edition, setEdition] = useState<Edition>(initial);
  const id = props.lang === "id";
  const versions: [Edition, string, string][] = [
    ["preview", id ? "Simulasi" : "Preview", "0:18"],
    ["practice", id ? "Praktik" : "Practice", "0:48"],
    ["tutorial", "Tutorial", "2:08"],
    ["matching", id ? "Uji model" : "Model test", "0:18"],
  ];
  return <div className="movie-series">
    <div className="edition-picker" role="group" aria-label={id ? "Jenis video" : "Video type"}>
      {versions.map(([value,label,time]) => <button type="button" key={value} aria-pressed={edition === value} onClick={() => setEdition(value)}>
        {label} <span>{time}</span>
      </button>)}
    </div>
    <Player key={props.lang + props.skill + edition} {...props} edition={edition} startOpen={startOpen && edition === initial} />
  </div>;
}

export function VideoDialog({ lang, skill, initial, onClose }: Clip & { initial?: Edition; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const name = catalog.find(item => item.id === skill)!.name;
  const id = lang === "id";
  useEffect(() => {
    const el = dialog.current!;
    const opener = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (opener instanceof HTMLButtonElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={dialog} className="skill-film-dialog" aria-labelledby="film-title"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div>
      <header><h2 id="film-title">{name}</h2>
        <button type="button" aria-label={id ? "Tutup video" : "Close video"} onClick={onClose}><X size={21} /></button>
      </header>
      <SkillVideo lang={lang} skill={skill} initial={initial} startOpen />
      <Link className="skill-inline" href={localePath("/skills/" + skill, lang)} onNavigate={onClose}>
        {id ? "Buka panduan skill" : "Open skill guide"} <ArrowUpRight size={16} aria-hidden />
      </Link>
    </div>
  </dialog>;
}
