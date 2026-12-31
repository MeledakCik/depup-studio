"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardCheck } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import { ActionBenchmark } from "./ActionBenchmark";
import { PrecisionResults } from "./PrecisionResults";
import foundation from "./foundation.json";
import field from "./field-results.json";
import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";

const source = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + foundation.revision;
const tools: Record<string, [string, string]> = {
  source: ["Sumber primer", "Primary sources"],
  document: ["Dokumen asli", "Source document"],
  query: ["Kueri baca saja", "Read-only query"],
  browser: ["Browser", "Browser"],
  test: ["Tes terarah", "Targeted test"],
  trace: ["Log eksekusi", "Execution trace"],
  artifact: ["Berkas lokal", "Local file"],
  structured: ["Konektor aplikasi", "App connector"],
};

export function FoundationReview({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [skill, setSkill] = useState<SkillId>("software-testing");
  const item = foundation.skills[skill];
  const tool = field.skills[skill];
  const target = catalog.find(row => row.id === item.next)!;
  const gaps: string[] = item.gaps;
  const previous = !gaps.length ? (id ? "Lengkap" : "Complete")
    : gaps.length === 2 ? (id ? "Tindakan dan verifikasi belum lengkap" : "Action and verification incomplete")
    : gaps.includes("action") ? (id ? "Tindakan belum lengkap" : "Action incomplete")
    : (id ? "Verifikasi belum lengkap" : "Verification incomplete");

  return <div className="foundation-review">
    <span className="guide-eyebrow">v{foundation.version} · {id ? "Pemeriksaan otomatis" : "Automated checks"}</span>
    <h2>{id ? "Apa yang perlu diperiksa?" : "What should you verify?"}</h2>
    <p>{id ? "Pilih skill untuk melihat contoh pemeriksaan hasil dan bagian yang perlu diperhatikan dari uji sebelumnya."
      : "Choose a skill to see how to check the result and what the earlier evaluation found."}</p>
    <div className="foundation-sample">
      <div>
        <SkillSelect<SkillId> id="foundation-choice" lang={lang} label={id ? "Pilih skill" : "Choose a skill"}
          value={skill} options={skillOptions(lang)} onChange={setSkill} search={id ? "Cari skill atau tugas…" : "Find a skill or task…"} />
        <div className="foundation-prior" aria-live="polite">
          <small>{id ? "Jawaban sebelumnya" : "Previous response"} · v{foundation.baseline} · {item.case}</small>
          <strong>{previous}</strong>
        </div>
      </div>
      <div aria-live="polite" className="foundation-instruction">
        <strong><ClipboardCheck size={19} aria-hidden="true" />{id ? "Contoh verifikasi" : "Example check"}</strong>
        <p>{item[lang]}</p>
        <small className="foundation-tool">{id ? "Contoh alat atau sumber" : "Example tool or source"} · {tools[tool.capability][id ? 0 : 1]} · {tool.checks} {id ? "uji otomatis" : "automated checks"}</small>
        <div className="film-links">
          <Link className="skill-inline" href={localePath("/skills/" + skill, lang)}>{id ? "Buka panduan" : "Open guide"} →</Link>
          <Link className="skill-inline" href={localePath("/skills/" + target.id, lang)}>{id ? "Terkait" : "Related"} · {target.name} ↗</Link>
        </div>
      </div>
    </div>
    <ActionBenchmark lang={lang} skill={skill} choose={setSkill} />
    <PrecisionResults lang={lang} skill={skill} name={catalog.find(row => row.id === skill)!.name} />
    <p className="foundation-note">{id
      ? `Dalam pengujian terpisah, pemeriksa bukti lulus ${foundation.controls} uji pada ${catalog.length} contoh catatan bukti. Uji ini mencakup data yang sesuai, hilang, bertentangan, atau salah tipe.`
      : `In a separate evaluation, the evidence checker passed ${foundation.controls} tests across ${catalog.length} sample records. Tests covered matching, missing, conflicting and mistyped values.`}</p>
    <div className="film-links">
      <a className="skill-inline" href={source + "/training/agent-capabilities/precision-v18.6.md"}>{id ? "25 latihan praktik" : "25 exercises in Indonesian"} ↗</a>
      <a className="skill-inline" href={source + "/evals/foundation/report.json"}>{id ? "Laporan per skill" : "Per-skill report"} ↗</a>
      <a className="skill-inline" href={`/skill-downloads/${foundation.version}/sha256.json`}>SHA-256 ↗</a>
    </div>
  </div>;
}
