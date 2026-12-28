"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import { SkillExample } from "./SkillExamples";
import { SkillInstaller } from "./SkillInstaller";

const goals = [
  ["deep-research-council", "Memeriksa klaim", "Check a claim"],
  ["academic-writing", "Menyusun skripsi atau tesis", "Write a thesis or dissertation"],
  ["web-ui-design", "Mendesain halaman web", "Design a website"],
  ["debugging-and-observability", "Mencari penyebab galat", "Diagnose an app error"],
  ["software-testing", "Menguji fitur aplikasi", "Test an app feature"],
  ["mcp-workspace", "Memakai komputer atau ponsel", "Use a computer or phone"],
  ["token-efficiency", "Menghemat token AI", "Reduce AI token usage"],
  ["application-security", "Meninjau keamanan aplikasi", "Review app security"],
  ["document-intelligence", "Membaca tabel PDF", "Read PDF tables"],
  ["research-data-analysis", "Menganalisis data penelitian", "Analyze research data"],
  ["ai-llm-engineering", "Membangun asisten AI", "Build an AI assistant"],
] as const satisfies readonly (readonly [SkillId, string, string])[];

const levels = [
  ["Ringkas", "Brief", "Utamakan kesimpulan dan satu cara untuk memeriksanya.", "Lead with the conclusion and one way to verify it."],
  ["Standar", "Standard", "Jelaskan langkah utama, bukti, dan batas hasil.", "Explain the main steps, evidence and limitations."],
  ["Mendalam", "In depth", "Bandingkan alternatif, uji asumsi, dan sertakan bukti, ketidakpastian, serta langkah verifikasi.", "Compare alternatives, test assumptions and include evidence, uncertainty and verification steps."],
];
const formats = [["Ringkasan", "Summary"], ["Tabel perbandingan", "Comparison table"], ["Panduan langkah demi langkah", "Step-by-step guide"], ["Daftar periksa", "Checklist"], ["Laporan", "Report"]];

export function SkillWorkspace({ lang, children }: { lang: Lang; children: ReactNode }) {
  const id = lang === "id";
  const [selection, setSelection] = useState<SkillId>("deep-research-council");
  const [form, setForm] = useState({ goal: "", context: "", tech: "", limits: "", depth: 1, format: 0 });
  const [result, setResult] = useState("");
  const skill = catalog.find(item => item.id === selection)!;
  const example = scenarios[selection][lang];
  const goal = goals.find(([key]) => key === selection);

  useEffect(() => {
    const param = new URLSearchParams(location.search).get("skill");
    const match = catalog.find(item => item.id === param);
    if (match) setSelection(match.id);
  }, []);

  function select(next: SkillId) {
    setSelection(next);
    setResult("");
    setForm(current => current.goal === example.task ? { ...current, goal: "" } : current);
  }
  function edit(changes: Partial<typeof form>) {
    setForm({ ...form, ...changes });
    setResult("");
  }
  function build() {
    const text = [
      (id ? "Gunakan skill " : "Use the skill ") + skill.name + " (" + skill.id + ").",
      form.goal.trim(),
      form.context.trim() && (id ? "Konteks proyek — " : "Project context — ") + form.context.trim(),
      form.tech.trim() && (id ? "Teknologi — " : "Technology — ") + form.tech.trim(),
      form.limits.trim() && (id ? "Batasan — " : "Constraints — ") + form.limits.trim(),
      (id ? "Format hasil — " : "Output format — ") + formats[form.format][id ? 0 : 1] + ".",
      levels[form.depth][id ? 2 : 3],
      (id ? "Pastikan bahan berikut tersedia sebelum menyimpulkan. " : "Confirm the following inputs before drawing conclusions. ") + example.inputs + ".",
      id ? "Jika bukti kurang, sebutkan apa yang belum bisa dipastikan." : "If evidence is missing, explain what remains uncertain.",
    ].filter(Boolean).join("\n");
    setResult(text);
    requestAnimationFrame(() => document.getElementById("generated-prompt")?.focus());
  }

  return <>
    <section className="skill-start skill-width" id="start" aria-labelledby="start-heading">
      <div>
        <span className="guide-eyebrow">{id ? "Pilih berdasarkan tujuan" : "Start with a goal"}</span>
        <h2 id="start-heading">{id ? "Apa yang ingin Anda kerjakan?" : "What do you want to do?"}</h2>
        <label>
          <span className="sr-only">{id ? "Pilih tugas" : "Choose a task"}</span>
          <select id="task-choice" value={selection} onChange={event => select(event.target.value as SkillId)}>
            {!goal && <option value={selection}>{example.task}</option>}
            {goals.map(([key, indo, en]) => <option key={key} value={key}>{id ? indo : en}</option>)}
          </select>
        </label>
      </div>
      <div className="guide-match" aria-live="polite">
        <span className="guide-eyebrow">{id ? "Rekomendasi skill" : "Recommended skill"}</span>
        <h3>{skill.name}</h3>
        <p>{skill.descriptions[lang]}</p>
        <div className="skill-actions">
          <Link href={localePath("/skills/" + selection, lang)}>{id ? "Lihat panduan" : "View guide"} <ArrowUpRight size={16} /></Link>
          <a href="#builder">{id ? "Buat prompt" : "Build prompt"} <ArrowDown size={15} /></a>
        </div>
      </div>
    </section>
    {children}
    <section id="builder" className="skill-width skill-section">
      <h2>{id ? "Buat prompt Anda" : "Build your prompt"}</h2>
      <p>{id ? "Sesuaikan instruksi dengan tugas Anda. Teks disusun di browser, tanpa panggilan ke model AI." : "Adapt the instructions to your task. Your browser assembles the text without calling an AI model."}</p>
      <div className="builder-grid">
        <form autoComplete="off" method="post" onSubmit={event => { event.preventDefault(); build(); }}>
          <label className="wide">Skill
            <select value={selection} onChange={event => select(event.target.value as SkillId)}>{catalog.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
          </label>
          <label className="wide">{id ? "Tujuan tugas" : "Task goal"}
            <textarea required name="goal" rows={3} maxLength={1600} placeholder={example.task} value={form.goal} onChange={event => edit({ goal: event.target.value })} />
          </label>
          <button type="button" className="fill-sample wide" onClick={() => edit({ goal: example.task })}>{id ? "Gunakan contoh tugas" : "Use example goal"}</button>
          <label className="wide">{id ? "Konteks proyek" : "Project context"}
            <input name="context" maxLength={900} placeholder={id ? "Misalnya, website toko kecil" : "For example, a small online store"} value={form.context} onChange={event => edit({ context: event.target.value })} />
          </label>
          <label>{id ? "Teknologi" : "Technology"}<input name="tech" maxLength={250} placeholder="PDF, Excel, React…" value={form.tech} onChange={event => edit({ tech: event.target.value })} /></label>
          <label>{id ? "Batasan" : "Constraints"}<input name="limits" maxLength={650} placeholder={id ? "Biaya, izin, waktu…" : "Budget, permissions, time…"} value={form.limits} onChange={event => edit({ limits: event.target.value })} /></label>
          <label>{id ? "Kedalaman" : "Depth"}<select name="depth" value={form.depth} onChange={event => edit({ depth: +event.target.value })}>{levels.map((row, index) => <option value={index} key={index}>{row[id ? 0 : 1]}</option>)}</select></label>
          <label>{id ? "Format hasil" : "Output format"}<select name="format" value={form.format} onChange={event => edit({ format: +event.target.value })}>{formats.map((row, index) => <option value={index} key={index}>{row[id ? 0 : 1]}</option>)}</select></label>
          <div className="skill-actions wide">
            <button className="skill-btn primary" type="submit" disabled={!form.goal.trim()}>{id ? "Buat prompt" : "Generate prompt"} <ArrowRight size={17} /></button>
            <button type="button" className="skill-btn" onClick={() => edit({ goal: "", context: "", tech: "", limits: "", depth: 1, format: 0 })}><RotateCcw size={15} /> Reset</button>
          </div>
        </form>
        <div id="generated-prompt" tabIndex={-1} aria-live="polite">
          {result ? <SkillExample key={result} lang={lang} title={id ? "Prompt siap disalin" : "Ready to copy"} prompt={result} /> :
            <div className="builder-hint"><span className="guide-eyebrow">{id ? "Sebelum mulai" : "Before you start"}</span>
              <h3>{skill.name}</h3><p>{example.inputs}.</p><p>{id ? "Isi tujuan atau pilih contoh, lalu buat prompt. Hindari memasukkan kata sandi atau data pribadi." : "Enter your goal or use the sample, then generate a prompt. Leave out passwords and personal data."}</p></div>}
          <a className="skill-inline" href="#installation">{id ? "Pasang skill ini" : "Install this skill"} <ArrowDown size={16} /></a>
        </div>
      </div>
    </section>
    <SkillInstaller lang={lang} skill={selection} onSelect={select} />
  </>;
}
