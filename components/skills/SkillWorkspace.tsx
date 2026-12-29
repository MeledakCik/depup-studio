"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import { SkillExample } from "./SkillExamples";
import { SkillExplorer } from "./SkillExplorer";
import { SkillTryout, type Trial } from "./SkillTryout";
import { SkillInstaller } from "./SkillInstaller";
import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";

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
  const [trial, setTrial] = useState<Trial | null>(null);
  const [result, setResult] = useState("");
  const skill = catalog.find(item => item.id === selection)!;
  const example = scenarios[selection][lang];
  const find = id ? "Cari tugas atau skill…" : "Search tasks or skills…";

  useEffect(() => {
    const param = new URLSearchParams(location.search).get("skill");
    const match = catalog.find(item => item.id === param);
    if (match) setSelection(match.id);
  }, []);

  function select(next: SkillId) {
    if (next === "document-intelligence" && trial && !trial.picked) {
      setTrial({ ...trial, picked: true });
    }
    if (next === selection) return;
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
    if (selection === "document-intelligence" && trial && !trial.built) {
      setTrial({ ...trial, picked: true, built: true });
    }
    setResult(text);
    requestAnimationFrame(() => document.getElementById("generated-prompt")?.focus());
  }

  return <>
    <section className="skill-start skill-width" id="start" aria-labelledby="start-heading">
      <div>
        <span className="guide-eyebrow">{id ? "Pilih berdasarkan tujuan" : "Start with a goal"}</span>
        <h2 id="start-heading">{id ? "Apa yang ingin Anda kerjakan?" : "What do you want to do?"}</h2>
        <SkillSelect lang={lang} id="task-choice" label={id ? "Pilih tugas" : "Choose a task"} hideLabel
          value={selection} options={skillOptions(lang, true)} onChange={select} search={find} />
      </div>
      <div className="guide-match" aria-live="polite">
        <span className="guide-eyebrow">{id ? "Rekomendasi skill" : "Recommended skill"}</span>
        <h3>{skill.name}</h3>
        <p key={skill.id} className="match-copy">{skill.descriptions[lang]}</p>
        <div className="skill-actions">
          <Link href={localePath("/skills/" + selection, lang)}>{id ? "Lihat panduan" : "View guide"} <ArrowUpRight size={16} /></Link>
          <a href="#builder" onClick={() => {
            if (!form.goal.trim()) edit({ goal: example.task });
          }}>{id ? "Buat prompt" : "Build prompt"} <ArrowDown size={15} /></a>
        </div>
      </div>
    </section>
    <SkillExplorer lang={lang} skill={selection} onSelect={select} />
    {children}
    <section id="builder" className="skill-width skill-section">
      <h2>{id ? "Buat prompt Anda" : "Build your prompt"}</h2>
      <p>{id ? "Pilih contoh atau tulis tugas sendiri. Setelah itu, salin instruksi yang dibuat di sini ke aplikasi AI Anda." : "Start with an example or describe your task. Copy the instructions you build here into your AI app."}</p>
      <div className="builder-grid">
        <form autoComplete="off" method="post" onSubmit={event => { event.preventDefault(); build(); }}>
          <SkillSelect lang={lang} id="builder-skill" wide label="Skill" value={selection}
            options={skillOptions(lang)} onChange={select} search={find} />
          <label className="wide">{id ? "Tujuan tugas" : "Task goal"}
            <textarea required name="goal" rows={3} maxLength={1600} placeholder={example.task} value={form.goal} onChange={event => edit({ goal: event.target.value })} />
          </label>
          <button type="button" className="fill-sample wide" onClick={() => edit({ goal: example.task })}>{id ? "Gunakan contoh tugas" : "Use example goal"}</button>
          <label className="wide">{id ? "Konteks proyek" : "Project context"}
            <input name="context" maxLength={900} placeholder={id ? "Misalnya, website toko kecil" : "For example, a small online store"} value={form.context} onChange={event => edit({ context: event.target.value })} />
          </label>
          <label>{id ? "Teknologi" : "Technology"}<input name="tech" maxLength={250} placeholder="PDF, Excel, React…" value={form.tech} onChange={event => edit({ tech: event.target.value })} /></label>
          <label>{id ? "Batasan" : "Constraints"}<input name="limits" maxLength={650} placeholder={id ? "Biaya, izin, waktu…" : "Budget, permissions, time…"} value={form.limits} onChange={event => edit({ limits: event.target.value })} /></label>
          <SkillSelect lang={lang} id="builder-depth" label={id ? "Kedalaman" : "Depth"} value={form.depth}
            options={levels.map((row, value) => ({ value, label: row[id ? 0 : 1] }))} onChange={depth => edit({ depth })} />
          <SkillSelect lang={lang} id="builder-format" label={id ? "Format hasil" : "Output format"} value={form.format}
            options={formats.map((row, value) => ({ value, label: row[id ? 0 : 1] }))} onChange={format => edit({ format })} />
          <div className="skill-actions wide">
            <button className="skill-btn primary" type="submit" disabled={!form.goal.trim()}>{id ? "Buat prompt" : "Generate prompt"} <ArrowRight size={17} /></button>
            <button type="button" className="skill-btn" onClick={() => edit({ goal: "", context: "", tech: "", limits: "", depth: 1, format: 0 })}><RotateCcw size={15} /> Reset</button>
          </div>
        </form>
        <div id="generated-prompt" tabIndex={-1} aria-live="polite">
          {result ? <SkillExample key={result} lang={lang} title={id ? "Prompt siap disalin" : "Ready to copy"} prompt={result} /> :
            <div className="builder-hint"><span className="guide-eyebrow">{id ? "Sebelum mulai" : "Before you start"}</span>
              <h3>{skill.name}</h3><p>{example.inputs}.</p><p>{id ? "Teks disusun di perangkat ini. Jangan masukkan kata sandi atau data pribadi." : "Your prompt is built on this device. Leave out passwords and personal data."}</p></div>}
          <a className="skill-inline" href="#installation">{id ? "Pasang skill ini" : "Install this skill"} <ArrowDown size={16} /></a>
        </div>
      </div>
    </section>
    <SkillInstaller lang={lang} skill={selection} onSelect={select} />
    <SkillTryout lang={lang} trial={trial} onChange={setTrial} />
  </>;
}
