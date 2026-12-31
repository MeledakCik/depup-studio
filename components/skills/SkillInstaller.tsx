"use client";

import foundation from "./foundation.json";
import { Compatibility } from "./SkillEvidence";
import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";
import { useRef, useState, type ReactNode } from "react";
import { SkillExample } from "./SkillExamples";
import { scenarios } from "@/lib/skill-scenarios";
import { ArrowRight, ArrowUpRight, Check, Download, RotateCcw } from "lucide-react";
import { catalog, type SkillId } from "./catalog";
import type { Lang } from "@/lib/i18n";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
export const platforms = [
  ["Codex", "codex", ".agents", "https://developers.openai.com/codex/skills/"],
  ["Claude Code", "claude", ".claude", "https://code.claude.com/docs/en/skills"],
  ["Gemini CLI", "gemini", ".gemini", "https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md"],
  ["GitHub Copilot", "copilot", ".github", "https://docs.github.com/en/copilot/concepts/agents/about-agent-skills"],
  ["OpenCode", "opencode", ".opencode", "https://opencode.ai/docs/skills/"],
  ["Hermes Agent", "hermes", "~/.hermes", "https://hermes-agent.nousresearch.com/docs/user-guide/features/skills/"],
  ["ChatGPT", "chatgpt", "", "https://help.openai.com/en/articles/10169521-projects-in-chatgpt"],
] as const;

export function SkillInstaller({ lang, skill, onSelect, index, setIndex }: { index:number; setIndex:(next:number)=>void; lang: Lang; skill: SkillId; onSelect: (key: SkillId) => void }) {
  const id = lang === "id";
  const [name, key, root, docs] = platforms[index];
  const chat = key === "chatgpt";
  // The Hermes bundle namespaces its own guide to avoid a profile name collision.
  const hermesGuide = key === "hermes" && skill === "hermes-agent";
  const source = "skills/" + (hermesGuide ? "council-hermes-agent" : skill) + "/";
  const folder = root + "/" + source;
  return <section id="installation" className="skill-band">
    <div className="skill-width">
      <h2>{id ? "Pasang di aplikasi Anda" : "Set up your app"}</h2>
      <p>{id ? "Pilih aplikasi dan skill. Ikuti petunjuknya, lalu coba satu permintaan dan periksa jawaban AI." : "Choose an app and a skill. Follow the setup steps, try a request and check the reply."}</p>
      <Compatibility lang={lang} skill={skill}/>
      <div className="setup-guide">
        <div className="setup-fields">
          <SkillSelect lang={lang} label={id ? "Aplikasi" : "App"} id="setup-host" value={index}
            options={platforms.map(([title], value) => ({ value, label: title }))} onChange={setIndex} />
          <SkillSelect lang={lang} label="Skill" id="setup-skill" value={skill}
            options={skillOptions(lang)} onChange={onSelect} search={id ? "Cari tugas atau skill…" : "Search tasks or skills…"} />
          {chat ? <a className="skill-btn primary" target="_blank" rel="noopener noreferrer" href={repo + "/blob/main/skills/" + skill + "/SKILL.md"}>{id ? "Buka instruksi" : "Open instructions"} <ArrowUpRight size={16} /></a> :
            <a className="skill-btn primary" href={`/skill-downloads/${foundation.version}/` + (hermesGuide ? "platform-hermes" : skill) + ".zip"} download><Download size={17} />{hermesGuide ? (id ? "Unduh paket Hermes" : "Download Hermes bundle") : (id ? "Unduh skill" : "Download skill")}</a>}
          <a className="skill-inline" href={docs} target="_blank" rel="noopener noreferrer">{id ? "Panduan resmi " + name : "Official " + name + " guide"} <ArrowUpRight size={15} /></a>
        </div>
        <FirstRun key={key + skill} name={name} skill={skill} lang={lang} codex={key === "codex"} chat={chat}>
          <ol className="skill-steps">
            {chat ? <>
              <li><strong>{id ? "Siapkan instruksi" : "Prepare the instructions"}</strong>
                <p>{id ? "Buka SKILL.md. Lewati bagian di antara dua baris tanda hubung di awal berkas, lalu salin isi panduannya." : "Open SKILL.md. Skip the section between the first two lines of dashes, then copy the guide."}</p></li>
              <li><strong>{id ? "Tempel di proyek ChatGPT" : "Paste into a ChatGPT project"}</strong>
                <p>{id ? "Tambahkan teks pada instruksi proyek. Unggah hanya referensi yang relevan dan boleh dibagikan." : "Add the text to project instructions. Upload only relevant references you may share."}</p>
                <a className="skill-inline" target="_blank" rel="noopener noreferrer" href={repo + "/blob/main/adapters/chatgpt/INSTRUCTIONS.md"}>{id ? "Panduan lintas bidang" : "Multi-domain instructions"} <ArrowUpRight size={15} /></a></li>
            </> : <>
              <li><strong>{id ? "Ekstrak ZIP" : "Extract the ZIP"}</strong>
                <p>{id ? "Ambil folder berikut beserta SKILL.md, referensi, dan berkas pendukungnya." : "Locate this folder with its SKILL.md, references and supporting files."}</p>
                <code>{source}</code></li>
              <li><strong>{key === "hermes" ? (id ? "Salin ke profil Hermes" : "Copy into the Hermes profile") : (id ? "Salin ke folder proyek" : "Copy into your project")}</strong>
                <p>{id ? "Periksa lokasi berkas utama setelah disalin." : "Check that the main file is at this exact path."}</p>
                <code>{folder}SKILL.md</code></li>
            </>}
          </ol>
        </FirstRun>
      </div>
      <details className="setup-bundles">
        <summary>{id ? "Unduh koleksi lengkap untuk enam platform" : "Download the full collection for six platforms"}</summary>
        <div className="skill-packages">
          {platforms.filter(([, slug]) => slug !== "chatgpt").map(([title, slug]) =>
            <a key={slug} href={`/skill-downloads/${foundation.version}/platform-${slug}.zip`} download>
              <span>{title}<small>ZIP · v{foundation.version}</small></span><Download size={19} aria-hidden="true" />
            </a>)}
        </div>
        <div className="skill-actions">
          <a className="skill-inline" href={repo + "/blob/main/adapters/PLATFORMS.md"}>{id ? "Panduan semua platform" : "All platform guides"} <ArrowUpRight size={16} /></a>
          <a className="skill-inline" href={repo + "/archive/refs/heads/main.zip"}>{id ? "Unduh repositori ZIP" : "Download repository ZIP"} <Download size={16} /></a>
        </div>
      </details>
      {!chat && <details className="setup-instructions run-check">
        <summary>{id ? "Coba pemilihan alat dan verifikasi angka" : "Try tool selection and check a calculation"}</summary>
        <p>{id
          ? "Setiap ZIP berisi alat bantu Python di folder scripts. Aplikasi menentukan alat yang tersedia dan izinnya. Perencana memilih yang sesuai dengan tugas dan anggaran. Anda juga bisa menguji contoh ini secara lokal."
          : "Each ZIP includes Python helpers in the scripts folder. Your app supplies the available tools and permissions. The planner picks one that fits the task and budget. You can also try this example locally."}</p>
        <p>{id
          ? "Simpan contoh sebagai example.json di samping folder scripts. Dari folder hasil ekstraksi, jalankan perintah ini di PowerShell dengan Python 3.12."
          : "Save the sample as example.json next to the scripts folder. From the extracted folder, run this PowerShell command with Python 3.12."}</p>
        <code>Get-Content example.json -Raw | python scripts/number_check.py --auto</code>
        <p>{id
          ? "Perubahan dari 35/111 ke 80/111 adalah 40,54 poin persentase. Hasil yang cocok ditandai matched. Ubah nilai 40.54 menjadi 41.10 untuk melihat hasil reject."
          : "The change from 35/111 to 80/111 is 40.54 percentage points. The result should say matched. Change 40.54 to 41.10 to see the checker return reject."}</p>
        <a className="skill-inline" href={repo + "/blob/" + foundation.revision + "/evals/focus19/example.json"}>{id ? "Buka contoh JSON" : "View sample JSON"} <ArrowUpRight size={16} /></a>
      </details>}
    </div>
  </section>;
}

function FirstRun({ name, skill, lang, codex, chat, children }: {
  name: string; skill: SkillId; lang: Lang; codex: boolean; chat: boolean; children: ReactNode;
}) {
  const id = lang === "id";
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<"ok" | "retry" | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const selected = catalog.find(item => item.id === skill)!;
  const labels = id ? ["Pasang", "Coba", "Periksa"] : ["Set up", "Try", "Check"];
  const example = scenarios[skill][lang];
  const test = [
    codex ? "$" + skill : selected.name,
    id ? "Untuk contoh di bawah, jelaskan bahan yang diperlukan dan satu cara memeriksa hasil. Jangan jalankan tugas, gunakan alat, atau ubah berkas."
      : "For the example below, list the inputs needed and one way to verify the result. Do not perform the task, use tools or change files.",
    "“" + example.task + "”",
  ].join("\n");
  function go(next: number) {
    setStep(next);
    setResult(null);
    requestAnimationFrame(() => {
      const el = content.current;
      el?.focus({ preventScroll: true });
      if (el && (el.getBoundingClientRect().top < 65 || el.getBoundingClientRect().top > window.innerHeight / 2)) {
        el.scrollIntoView({ block: "start" });
      }
    });
  }

  return <div className="setup-instructions">
    <h3>{name} · {selected.name}</h3>
    <div className="first-steps" role="group" aria-label={id ? "Langkah penggunaan" : "Getting started"}>
      {labels.map((label, i) => <button type="button" key={label} onClick={() => go(i)}
        aria-current={i === step ? "step" : undefined} aria-controls="first-content">
        <span>{i + 1}</span>{label}
      </button>)}
    </div>
    <div ref={content} tabIndex={-1} id="first-content" aria-label={labels[step]} role="region">
      {step === 0 && children}
      {step === 1 && <>
        <p>{id ? "Buka percakapan baru di proyek atau profil tadi. Salin dan kirim permintaan ini di aplikasi Anda, lalu kembali ke sini." :
          "Open a new chat in the same project or profile. Copy this request, run it in your app and come back here."}</p>
        <SkillExample lang={lang} title={id ? "Permintaan uji" : "Test request"} prompt={test} />
      </>}
      {step === 2 && <>
        <strong>{id ? "Apakah jawabannya sesuai?" : "Does the reply fit?"}</strong>
        <p>{(id ? "Bahan yang perlu disebutkan — " : "Expected inputs — ") + example.inputs}.</p>
        <p>{id ? "Cari satu cara konkret untuk memeriksa hasil. Pastikan aplikasi tidak mengubah berkas. Hanya Anda yang bisa menilai jawaban di aplikasi." :
          "Look for a concrete way to check the result. Confirm no files changed. Only you can assess the reply in your app."}</p>
        <div className="first-actions">
          <button type="button" className="skill-btn primary" aria-pressed={result === "ok"} onClick={() => setResult("ok")}>
            <Check size={16} />{id ? "Sesuai" : "Looks right"}</button>
          <button type="button" className="skill-btn" aria-pressed={result === "retry"} onClick={() => setResult("retry")}>
            {id ? "Belum sesuai" : "Something is off"}</button>
        </div>
        <div role="status">
          {result === "ok" && <div className="first-feedback">
            <strong>{id ? "Anda menandai jawaban ini sesuai." : "You marked this reply as a match."}</strong>
            <a href="#builder" className="skill-inline">{id ? "Buat prompt untuk tugas Anda" : "Build a prompt for your task"} <ArrowRight size={16} /></a>
          </div>}
          {result === "retry" && <div className="first-feedback">
            <p>{id ? "Periksa kembali nama skill, bahan yang diminta, dan langkah pemasangan. Mulai percakapan baru setelah memperbaikinya." :
              "Check the skill name, requested inputs and setup steps. Start a new chat after making corrections."}</p>
            <button type="button" className="skill-inline" onClick={() => go(0)}><RotateCcw size={16} />{id ? "Ulangi panduan" : "Repeat setup"}</button>
          </div>}
        </div>
      </>}
      {step < 2 && <button type="button" className="skill-btn primary first-next" onClick={() => go(step + 1)}>
        {step === 0 ? (id ? "Lanjut ke contoh" : "Try an example") : (id ? "Periksa jawaban" : "Check the reply")} <ArrowRight size={16} />
      </button>}
    </div>
    <details><summary>{id ? "Skill belum terbaca?" : "Skill not detected?"}</summary>
      <p>{chat ? (id ? "Pastikan percakapan berada di proyek yang sama, instruksi tersimpan, dan referensi yang disebut tersedia." : "Check that your chat belongs to the same project, instructions are saved and the referenced files are available.")
        : (id ? "Periksa folder ganda setelah ekstraksi, nama SKILL.md, dan izin baca. Pastikan aplikasi membuka proyek atau profil yang benar." : "Check for a nested folder, the SKILL.md filename and read access. Confirm the active project or profile and skill support in the app.")}</p>
    </details>
  </div>;
}
