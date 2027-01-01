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
import counts from "./count-results.json";
import overlap from "./overlap-results.json";
import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";

const source = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + foundation.revision;
const numberChecks: Record<SkillId, string> = {
  "deep-research-council": "Cocokkan penyebut antar sumber.",
  "academic-writing": "Cocokkan jumlah sampel di tiap tabel.",
  "platform-migration": "Hitung bagian yang tumpang tindih sekali per tahap.",
  "document-intelligence": "Cocokkan penjumlahan tiap baris dengan total faktur.",
  "natural-writing": "Pertahankan nilai dan satuan asli.",
  "technical-docs-and-adr": "Hitung ulang hasil pada contoh.",
  "product-discovery-and-specs": "Tentukan nilai awal dan periode target.",
  "ai-video-production": "Cocokkan laju bingkai dan durasi tiap potongan.",
  "research-data-analysis": "Periksa bobot dan baris yang hilang.",
  "database-and-storage": "Periksa jumlah baris per kunci setelah penggabungan.",
  "business-intelligence": "Jumlahkan pembilang dan penyebut sebelum membagi.",
  "performance-and-cost-engineering": "Samakan satuan dan periode tagihan.",
  "web-ui-design": "Cocokkan jumlah lebar dan jarak dengan lebar layar.",
  "ui-component-motion": "Masukkan jeda dalam durasi total.",
  "accessibility-engineering": "Periksa rasio kontras sebelum pembulatan.",
  "localization-engineering": "Pastikan tanda desimal dan pemisah ribuan.",
  "software-testing": "Pisahkan tes yang dilewati dari tes yang lulus.",
  "android-compose": "Periksa kerapatan layar sebelum mengonversi dp.",
  "ios-development": "Bedakan satuan poin dan piksel.",
  "desktop-development": "Periksa skala di tiap monitor.",
  "api-backend-architecture": "Hitung ID unik lintas halaman.",
  "mcp-server-development": "Cocokkan ID permintaan dengan ID respons.",
  "project-scaffolding": "Kecualikan berkas yang dibuat otomatis.",
  "agent-evaluation-observability": "Pasangkan skor berdasarkan ID kasus.",
  "debugging-and-observability": "Periksa durasi yang saling tumpang tindih.",
  "incident-response-and-forensics": "Samakan zona waktu ke UTC sebelum menghitung.",
  "ai-llm-engineering": "Pisahkan token dalam cache dan token yang ditagihkan.",
  "token-efficiency": "Tandai estimasi dan tahap pembulatan.",
  "usage-limit-recovery": "Periksa zona waktu pembaruan dan sisa kuota.",
  "skill-development-and-evaluation": "Pisahkan perbaikan dari penurunan hasil.",
  "release-engineering": "Cocokkan jumlah perubahan per berkas.",
  "skill-security-audit": "Hitung temuan unik per cakupan.",
  "application-security": "Kelompokkan temuan menurut kontrol yang terdampak.",
  "infrastructure-iac": "Periksa kapasitas saat beban normal dan puncak.",
  "codebase-memory": "Hitung hanya revisi yang masih berlaku.",
  "hermes-agent": "Pisahkan pemakaian per profil aktif.",
  "mcp-workspace": "Hitung setiap tindakan yang terkonfirmasi sekali.",
};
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
        <div className="math-cue">{id ? numberChecks[skill] : tool.cue}</div>
        <small className="foundation-tool">{id ? "Contoh alat atau sumber" : "Example tool or source"} · {tools[tool.capability][id ? 0 : 1]} · {tool.checks} {id ? "uji otomatis" : "automated checks"}</small>
        <details className="math-example overlap-example">
          <summary>{id ? "Uji GPT-6 tanpa alat" : "GPT-6 without tools"} · v{overlap.version}</summary>
          <small>{id ? "Satu soal per jenis, masing-masing meminta tiga angka. Hasil ini hanya mengukur contoh yang diuji." :
            "One question per task, each with three numbers. Scores apply only to these examples."}</small>
          {(["domain","long"] as const).map(name => {
            const result = overlap.skills[skill][name];
            const score = (n: number | null) => n === null ? (id ? "ditolak" : "rejected") : n+"/3";
            return <div key={name}>
              <b>{name === "domain" ? (id ? "Soal bidang" : "Domain task") : (id ? "Tiga daftar panjang" : "Three long lists")}</b>
              <span>{id ? "Biasa" : "Plain"} {score(result.base)} · {id ? "Panduan" : "Guided"} {score(result.guide)}</span>
            </div>;
          })}
          <a href="#overlap-results" className="skill-inline">{id ? "Lihat uji irisan" : "Explore overlap tests"} ↑</a>
        </details>
        <details className="math-example count-example">
          <summary>{id ? "Soal hitung untuk skill ini" : "Calculation for this skill"} · v{counts.version}</summary>
          <small>{id ? "GPT-6 tanpa alat. Skor menunjukkan berapa angka yang tepat dalam satu soal. Hasil ini hanya berlaku untuk soal tersebut." : "GPT-6 without tools. Scores count correct numbers for one question and apply to that question only."}</small>
          {counts.runs.map(row => {
            const answer = row.skills[skill].domain;
            const score = (value: number | null) => value == null ? (id ? "ditolak" : "rejected") : value + "/3";
            return <div key={row.effort}>
              <b>{row.effort === "high" ? (id ? "Penalaran tinggi" : "High reasoning") : (id ? "Penalaran rendah" : "Low reasoning")}</b>
              <span>{id ? "Biasa" : "Plain"} {score(answer.base)} · {id ? "Panduan + format" : "Guide + format"} {score(answer.guide)}</span>
            </div>;
          })}
          <a href="#count-results" className="skill-inline">{id ? "Bandingkan semua hasil" : "Compare all results"} ↑</a>
        </details>
        <details className="math-example archive-example">
          <summary>{id ? "Arsip satu soal per model" : "Archived question by model"} · v{field.version}</summary>
          <small>{id ? "Angka tepat dari tiga hasil, tanpa alat. Satu soal belum mengukur mutu seluruh skill." : "Correct numbers out of three without tools. One example cannot measure overall skill quality."}</small>
          {tool.examples.map(row=><div key={row.model}>
            <b>{row.model.toUpperCase()}</b>
            <span>{id?"Tanpa panduan":"Without guide"} {(row.invalid as string[]).includes("base") ? (id?"format salah":"invalid format") : row.base+"/3"} · {id?"Dengan panduan":"With guide"} {(row.invalid as string[]).includes("guide") ? (id?"format salah":"invalid format") : row.guide+"/3"}</span>
          </div>)}
        </details>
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
      <a className="skill-inline" href={source + "/evals/math19/domain.py"}>{id ? "37 soal hitung" : "37 calculation examples"} ↗</a>
      <a className="skill-inline" href={`/skill-downloads/${foundation.version}/sha256.json`}>SHA-256 ↗</a>
    </div>
  </div>;
}
