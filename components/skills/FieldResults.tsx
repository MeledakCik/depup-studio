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
const url = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + data.revision + "/evals/field19/";

export function FieldResults({ lang }: {lang: Lang}) {
  const id = lang === "id";
  const [index, setIndex] = useState(0);
  const [sql, setSql] = useState(false);
  const locale = id ? "id-ID" : "en-US";
  const fmt = (n: number) => n.toLocaleString(locale, {maximumFractionDigits: 1});
  const group = sql ? data.sql : data.runs[index];
  const delta = group.guide.correct - group.base.correct;
  const labels = id ? ["Tanpa panduan", "Dengan panduan"] : ["Without guide", "With guide"];
  return <>
    <section id="field-results" className="field-report" aria-labelledby="field-heading">
      <span className="guide-eyebrow">Codex CLI · {data.cases} {id ? "kasus dari repo" : "repository cases"}</span>
      <h2 id="field-heading">{id ? "Seberapa tepat hasil hitung AI?" : "How accurate are the calculations?"}</h2>
      <p>{id ? "Kami memeriksa tiga angka per kasus dari riwayat kode, pengujian dan paket rilis. Kasus hanya lulus jika ketiga angka cocok dengan perhitungan terpisah."
        : "We checked three numbers per case using code history, test runs and release files. A case passed only when all three matched an independent calculation."}</p>
      <div className="bench-controls">
        <div role="group" aria-label={id ? "Cara menghitung" : "Calculation method"}>
          {[id ? "Tanpa alat" : "No tools", "SQLite"].map((label, i) =>
            <button type="button" key={label} aria-pressed={sql === !!i} onClick={() => setSql(!!i)}>{label}</button>)}
        </div>
        {sql ? <span className="field-model">{data.sql_model.toUpperCase()}</span> :
          <div role="group" aria-label="Model">{data.runs.map((run, i) =>
            <button type="button" key={run.model} aria-pressed={index === i} onClick={() => setIndex(i)}>{run.model.toUpperCase()}</button>)}</div>}
      </div>
      <div aria-live="polite" aria-atomic="true" className="field-outcome">
        {[group.base, group.guide].map((row, i) => <div key={labels[i]}>
          <span>{labels[i]}</span>
          <strong>{row.correct} <small>/ {data.cases}</small></strong>
          <div className="bench-meter"><i style={{width: row.correct / data.cases * 100 + "%"}} /></div>
          <small>{fmt(row.tokens)} {id ? "token" : "tokens"}{"retries" in row && row.retries > 0 ? "*" : ""} · {fmt(row.elapsed_ms / 1000)} {id ? "detik" : "s"}</small>
        </div>)}
        <p><b>{delta > 0 ? "+" : ""}{delta} {id ? "kasus tepat" : "correct cases"}</b>{" · "}
          {sql ? (id ? "Satu kueri dependensi menjelaskan seluruh selisih. Setiap kueri diuji pada 18 kasus."
            : "One dependency query accounts for the entire difference. Each query was tested on 18 cases.")
            : (id ? "Pada percobaan tanpa alat, kedua model lebih sering salah saat diberi panduan. Gunakan kalkulator atau kueri untuk mengecek angka."
              : "Both models made more mistakes with the guide when working without tools. Verify numbers with a calculator or query.")}</p>
      </div>
      <details className="field-breakdown">
        <summary>{id ? "Lihat hasil per pekerjaan" : "Compare task types"}<ChevronDown size={17} aria-hidden /></summary>
        <table><caption>{id ? "Kasus tepat dari 18 per pekerjaan" : "Correct cases out of 18 per task type"}</caption>
          <thead><tr><th scope="col">{id ? "Pekerjaan" : "Task"}</th>{labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{(Object.keys(topics) as Array<keyof typeof topics>).map(key =>
            <tr key={key}><th scope="row">{topics[key][id ? 0 : 1]}</th><td>{group.base.by_topic[key]}</td><td>{group.guide.by_topic[key]}</td></tr>)}</tbody>
        </table>
        <p>{sql ? (id ? "Model hanya melihat skema tabel. Kami menjalankan enam kueri per kondisi, masing-masing pada 18 kumpulan data. Waktu dan token mencakup pembuatan kueri."
          : "The model only saw table schemas. We ran six queries per condition on 18 datasets each. Time and tokens cover query generation.")
          : (id ? "Setiap kondisi memakai 12 permintaan, masing-masing memuat sembilan kasus. * Satu permintaan GPT-5.6 tanpa panduan diulang. Waktunya tercatat, token percobaan awal tidak tersedia."
          : "Each condition used 12 requests of nine cases. * One GPT-5.6 request without a guide was retried. Its time is included. Token usage for the first attempt was unavailable.")}</p>
      </details>
      <p className="field-caption">{id ? "Data publik dari satu proyek. Hasil hanya mencakup enam jenis tugas hitung. Biaya pemakaian tidak tersedia." :
        "Public data from one project. These results cover six types of numerical tasks. Billing data was unavailable."}</p>
      <div className="film-links"><a href={url+"README.md"} className="skill-inline">{id?"Metode dan temuan":"Method and findings"} <ArrowUpRight size={16}/></a>
        <a href={url+"report.json"} className="skill-inline">{id?"Data pengujian":"Test results"} <ArrowUpRight size={16}/></a>
        <a href="#platform-checks" className="skill-inline">{id?"Cek aplikasi":"Check apps"} ↓</a></div>
    </section>
    <section id="platform-checks" className="field-report" aria-labelledby="platform-heading">
      <span className="guide-eyebrow">{id ? "Cakupan pengujian" : "Test coverage"}</span>
      <h3 id="platform-heading">{id?"Apa yang sudah diuji di tiap aplikasi?":"What did we test in each app?"}</h3>
      <p>{id?"Claude Code, Gemini CLI, OpenCode, Cline dan Roo Code memakai Qwen lokal. Hasil hitungnya hanya berlaku untuk model dan pengaturan yang diuji. Buka tiap aplikasi untuk melihat rinciannya."
        :"Claude Code, Gemini CLI, OpenCode, Cline and Roo Code used local Qwen. Results apply only to the tested model and settings. Open each app for details."}</p>
      {data.platforms.map(app=><details key={app.name} className="field-host">
        <summary><span>{app.name}</span><span>{app.level[id?0:1]}</span><ChevronDown size={16} aria-hidden /></summary>
        <p>{app.version} · {app.note[id?0:1]}</p>
      </details>)}
      <a className="skill-inline" href={url+"platforms.json"}>{id?"Bukti per aplikasi":"App test record"} <ArrowUpRight size={16}/></a>
    </section>
  </>;
}
