"use client";

import { useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { catalog, type SkillId } from "./catalog";
import type { Lang } from "@/lib/i18n";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const platforms = [
  ["Codex", "codex", ".agents", "https://developers.openai.com/codex/skills/"],
  ["Claude Code", "claude", ".claude", "https://code.claude.com/docs/en/skills"],
  ["Gemini CLI", "gemini", ".gemini", "https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md"],
  ["GitHub Copilot", "copilot", ".github", "https://docs.github.com/en/copilot/concepts/agents/about-agent-skills"],
  ["OpenCode", "opencode", ".opencode", "https://opencode.ai/docs/skills/"],
  ["Hermes Agent", "hermes", "~/.hermes", "https://hermes-agent.nousresearch.com/docs/user-guide/features/skills/"],
  ["ChatGPT", "chatgpt", "", "https://help.openai.com/en/articles/10169521-projects-in-chatgpt"],
] as const;

export function SkillInstaller({ lang, skill, onSelect }: { lang: Lang; skill: SkillId; onSelect: (key: SkillId) => void }) {
  const id = lang === "id";
  const [index, setIndex] = useState(0);
  const [name, key, root, docs] = platforms[index];
  const chat = key === "chatgpt";
  const selected = catalog.find(item => item.id === skill)!;
  // The Hermes bundle namespaces its own guide to avoid a profile name collision.
  const hermesGuide = key === "hermes" && skill === "hermes-agent";
  const source = "skills/" + (hermesGuide ? "council-hermes-agent" : skill) + "/";
  const folder = root + "/" + source;
  const test = (key === "codex" ? "$" + skill : selected.name) + (id
    ? " — Jelaskan bahan yang diperlukan dan satu cara memeriksa hasil. Jangan ubah berkas."
    : " — List the necessary inputs and one way to verify the result. Do not change files.");
  return <section id="installation" className="skill-band">
    <div className="skill-width">
      <h2>{id ? "Pasang di aplikasi Anda" : "Set up your app"}</h2>
      <p>{id ? "Pilih aplikasi dan skill untuk melihat langkah pemasangan, cara mencoba, dan bantuan." : "Choose an app and skill for setup instructions, a first test and troubleshooting."}</p>
      <div className="setup-guide">
        <div className="setup-fields">
          <label>{id ? "Aplikasi" : "App"}
            <select id="setup-host" value={index} onChange={e => setIndex(+e.target.value)}>
              {platforms.map(([title], i) => <option key={title} value={i}>{title}</option>)}
            </select>
          </label>
          <label>Skill
            <select id="setup-skill" value={skill} onChange={e => onSelect(e.target.value as SkillId)}>
              {catalog.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          {chat ? <a className="skill-btn primary" href={repo + "/blob/main/skills/" + skill + "/SKILL.md"}>{id ? "Buka instruksi" : "Open instructions"} <ArrowUpRight size={16} /></a> :
            <a className="skill-btn primary" href={"/skill-downloads/18.4.0/" + (hermesGuide ? "platform-hermes" : skill) + ".zip"} download><Download size={17} />{hermesGuide ? (id ? "Unduh paket Hermes" : "Download Hermes bundle") : (id ? "Unduh skill" : "Download skill")}</a>}
          <a className="skill-inline" href={docs}>{id ? "Panduan resmi" : "Official guide"} {name} <ArrowUpRight size={15} /></a>
        </div>
        <div className="setup-instructions" aria-live="polite">
          <h3>{name} · {selected.name}</h3>
          <ol className="skill-steps">
            {chat ? <>
              <li><strong>{id ? "Siapkan instruksi" : "Prepare the instructions"}</strong>
                <p>{id ? "Buka SKILL.md dan salin panduan setelah blok metadata. ChatGPT menggunakan instruksi proyek untuk alur ini." : "Open SKILL.md and copy the guide below the metadata block. This workflow uses project instructions in ChatGPT."}</p></li>
              <li><strong>{id ? "Tempel di proyek ChatGPT" : "Paste into a ChatGPT project"}</strong>
                <p>{id ? "Tambahkan teks pada instruksi proyek. Unggah hanya referensi yang relevan dan boleh dibagikan." : "Add the text to project instructions. Upload only relevant references you may share."}</p>
                <a className="skill-inline" href={repo + "/blob/main/adapters/chatgpt/INSTRUCTIONS.md"}>{id ? "Panduan lintas bidang" : "Multi-domain instructions"} <ArrowUpRight size={15} /></a></li>
            </> : <>
              <li><strong>{id ? "Ekstrak ZIP" : "Extract the ZIP"}</strong>
                <p>{id ? "Ambil folder berikut beserta SKILL.md, referensi, dan berkas pendukungnya." : "Locate this folder with its SKILL.md, references and supporting files."}</p>
                <code>{source}</code></li>
              <li><strong>{key === "hermes" ? (id ? "Salin ke profil Hermes" : "Copy into the Hermes profile") : (id ? "Salin ke proyek Anda" : "Copy into your project")}</strong>
                <p>{id ? "Pastikan berkas utama berada tepat di lokasi ini." : "Check that the main file is at this exact path."}</p>
                <code>{folder}SKILL.md</code></li>
            </>}
            <li><strong>{id ? "Buka sesi baru dan coba" : "Start a fresh session and test"}</strong>
              <p>{test}</p>
              <p>{id ? "Periksa apakah bahan dan cara verifikasi cocok dengan panduan skill ini." : "Check that the inputs and verification match this guide."}</p></li>
          </ol>
          <details key={key}><summary>{id ? "Skill belum terbaca?" : "Skill not detected?"}</summary>
            <p>{chat ? (id ? "Pastikan percakapan berada di proyek yang sama, instruksi tersimpan, dan referensi yang disebut tersedia." : "Check that your chat belongs to the same project, instructions are saved and the referenced files are available.")
              : (id ? "Periksa folder ganda setelah ekstraksi, nama SKILL.md, dan izin baca. Pastikan aplikasi membuka proyek atau profil yang benar dan mendukung skill." : "Check for a nested folder, the SKILL.md filename and read access. Confirm the active project or profile and skill support in the app.")}</p>
          </details>
        </div>
      </div>
      <details className="setup-bundles">
        <summary>{id ? "Unduh koleksi lengkap untuk enam platform" : "Download the full collection for six platforms"}</summary>
        <div className="skill-packages">
          {platforms.filter(([, slug]) => slug !== "chatgpt").map(([title, slug]) =>
            <a key={slug} href={`/skill-downloads/18.4.0/platform-${slug}.zip`} download>
              <span>{title}<small>ZIP · v18.4.0</small></span><Download size={19} aria-hidden="true" />
            </a>)}
        </div>
        <div className="skill-actions">
          <a className="skill-inline" href={repo + "/blob/main/adapters/PLATFORMS.md"}>{id ? "Panduan semua platform" : "All platform guides"} <ArrowUpRight size={16} /></a>
          <a className="skill-inline" href={repo + "/archive/refs/heads/main.zip"}>{id ? "Unduh repositori ZIP" : "Download repository ZIP"} <Download size={16} /></a>
        </div>
      </details>
    </div>
  </section>;
}
