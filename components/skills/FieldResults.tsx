"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import data from "./field-results.json";

const topics = {
  ci: ["Durasi uji CI", "CI job times"],
  diff: ["Perubahan kode", "Code changes"],
  deps: ["Dependensi MCP", "MCP dependencies"],
  zip: ["Kompresi ZIP", "ZIP compression"],
  budget: ["Anggaran konteks", "Context budget"],
  pairs: ["Pilihan model", "Model rankings"],
} as const;
const root = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + data.revision + "/evals/";
const url = root + "focus19/";

export function FieldResults({ lang }: {lang: Lang}) {
  const id = lang === "id";
  const [index, setIndex] = useState(0);
  const [sql, setSql] = useState(false);
  const locale = id ? "id-ID" : "en-US";
  const fmt = (n: number) => n.toLocaleString(locale, {maximumFractionDigits: 1});
  const model = data.runs[index];
  const group = sql ? model.sql : model;
  const shorter = 100 * (1 - data.guide_chars.focused / data.guide_chars.full);
  const delta = group.guide.correct - group.base.correct;
  const gap = Math.abs(delta);
  const verdict = !gap ? (id ? "Jumlah jawaban tepat sama" : "Same number of correct answers")
    : id ? `${gap} jawaban tepat lebih ${delta > 0 ? "banyak" : "sedikit"} dengan panduan`
    : `${gap} ${delta > 0 ? "more" : "fewer"} correct ${gap === 1 ? "answer" : "answers"} with the guide`;
  const labels = id ? ["Tanpa panduan", "Dengan panduan"] : ["Without guide", "With guide"];
  return <>
    <section id="field-results" className="field-report" aria-labelledby="field-heading">
      <span className="guide-eyebrow">v{data.version} · Codex CLI · {data.cases} {id ? "kasus dari repo" : "repository cases"}</span>
      <h2 id="field-heading">{id ? "Seberapa tepat hasil hitung AI?" : "How accurate are the calculations?"}</h2>
      <p>{id ? "Kami memeriksa tiga angka per kasus dari riwayat kode, pengujian dan paket rilis. Kasus hanya lulus jika ketiga angka cocok dengan perhitungan terpisah."
        : "We checked three numbers per case using code history, test runs and release files. A case passed only when all three matched an independent calculation."}</p>
      <div className="bench-controls">
        <div role="group" aria-label={id ? "Cara menghitung" : "Calculation method"}>
          {[id ? "Tanpa alat" : "No tools", "SQLite"].map((label, i) =>
            <button type="button" key={label} aria-pressed={sql === !!i} onClick={() => setSql(!!i)}>{label}</button>)}
        </div>
        <div role="group" aria-label="Model">{data.runs.map((run, i) =>
          <button type="button" key={run.model} aria-pressed={index === i} onClick={() => setIndex(i)}>{run.model.toUpperCase()}</button>)}</div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="field-outcome">
        {[group.base, group.guide].map((row, i) => <div key={labels[i]}>
          <span>{labels[i]}</span>
          <strong>{row.correct} <small>/ {data.cases}</small></strong>
          <div className="bench-meter"><i style={{width: row.correct / data.cases * 100 + "%"}} /></div>
          <small>{fmt(row.tokens)} {id ? "token" : "tokens"} · {fmt(row.elapsed_ms / 1000)} {id ? "detik" : "s"}</small>
        </div>)}
        <p><b>{verdict}</b>{" · "}
          {sql ? (id ? "Model menulis kueri. Kami menjalankannya secara terpisah pada 18 kumpulan data per jenis tugas."
            : "The model wrote queries. We ran them separately on 18 datasets per task type.")
            : (id ? "Model menghitung langsung dari data. Untuk memeriksa hasilnya, pilih SQLite dan bandingkan per jenis tugas."
              : "The model calculated directly from the input. Select SQLite to compare results by task type.")}</p>
      </div>
      <details className="field-breakdown">
        <summary>{id ? "Lihat hasil per pekerjaan" : "Compare task types"}<ChevronDown size={17} aria-hidden /></summary>
        <table><caption>{id ? "Kasus tepat dari 18 per pekerjaan" : "Correct cases out of 18 per task type"}</caption>
          <thead><tr><th scope="col">{id ? "Pekerjaan" : "Task"}</th>{labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{(Object.keys(topics) as Array<keyof typeof topics>).map(key =>
            <tr key={key}><th scope="row">{topics[key][id ? 0 : 1]}</th><td>{group.base.by_topic[key]}</td><td>{group.guide.by_topic[key]}</td></tr>)}</tbody>
        </table>
        <p>{sql ? (id ? "Model menerima skema tabel dan pertanyaan. Satu kueri yang salah dapat memengaruhi 18 kasus sekaligus. Waktu dan token hanya mencakup pembuatan kueri."
          : "The model received table schemas and questions. One incorrect query can affect all 18 cases in a group. Time and tokens cover query generation only.")
          : (id ? `Tiap kondisi memakai 12 permintaan berisi sembilan kasus. Teks panduan berkurang ${fmt(shorter)}% dalam jumlah karakter. Pada uji v19.0.0 dengan panduan lama, model ini menjawab ${model.previous_guide} dari 108 kasus dengan tepat.`
          : `Each condition used 12 requests of nine cases. Guide text was ${fmt(shorter)}% shorter in characters. In a separate v19.0.0 run with the older guide, this model answered ${model.previous_guide} out of 108 cases correctly.`)}</p>
      </details>
      <p className="field-caption">{id
        ? `Uji ulang ini mencakup enam jenis tugas hitung dari satu proyek. Biaya tidak tersedia. Secara terpisah, 37 skill lulus ${data.checks} pemeriksaan otomatis untuk pemilihan alat dan verifikasi angka.`
        : `This rerun covers six calculation tasks from one project. Billing data was unavailable. Separately, 37 skills passed ${data.checks} automated checks for tool selection and numerical verification.`}</p>
      <div className="film-links"><a href={url+"README.md"} className="skill-inline">{id?"Metode dan temuan":"Method and findings"} <ArrowUpRight size={16}/></a>
        <a href={url+"report.json"} className="skill-inline">{id?"Data pengujian":"Test results"} <ArrowUpRight size={16}/></a>
        <a href="#platform-checks" className="skill-inline">{id?"Cek aplikasi":"Check apps"} ↓</a></div>
    </section>
    <section id="platform-checks" className="field-report" aria-labelledby="platform-heading">
      <span className="guide-eyebrow">v{data.platform_version} · {id ? "Riwayat pengujian" : "Previous tests"}</span>
      <h3 id="platform-heading">{id?"Apa yang sudah diuji di tiap aplikasi?":"What did we test in each app?"}</h3>
      <p>{id?"Claude Code, Gemini CLI, OpenCode, Cline dan Roo Code memakai Qwen lokal. Hasil hitungnya hanya berlaku untuk model dan pengaturan yang diuji. Buka tiap aplikasi untuk melihat rinciannya."
        :"Claude Code, Gemini CLI, OpenCode, Cline and Roo Code used local Qwen. Results apply only to the tested model and settings. Open each app for details."}</p>
      {data.platforms.map(app=><details key={app.name} className="field-host">
        <summary><span>{app.name}</span><span>{app.level[id?0:1]}</span><ChevronDown size={16} aria-hidden /></summary>
        <p>{app.version} · {app.note[id?0:1]}</p>
      </details>)}
      <a className="skill-inline" href={root+"field19/platforms.json"}>{id?"Bukti per aplikasi":"App test record"} <ArrowUpRight size={16}/></a>
    </section>
  </>;
}
