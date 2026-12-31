"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import data from "./field-results.json";

import { MathPractice } from "./MathPractice";

const topics: Record<string, [string, string]> = {
  ci: ["Durasi uji CI", "CI job times"], diff: ["Perubahan kode", "Code changes"],
  deps: ["Dependensi MCP", "MCP dependencies"], zip: ["Kompresi ZIP", "ZIP compression"],
  budget: ["Anggaran konteks", "Context budget"], pairs: ["Pilihan model", "Model rankings"],
  ranks: ["Perbandingan skor", "Score comparisons"], distinct: ["Kode unik", "Unique codes"],
  ceil: ["Pembulatan per kiriman", "Rounding per shipment"], ratio: ["Perubahan persentase", "Rate changes"],
  net: ["Saldo bersih", "Net balance"], time: ["Konversi durasi", "Time conversion"],
  cut: ["Batas nilai", "Thresholds"], locale: ["Format angka", "Number formats"],
  mean: ["Rata-rata dan median", "Mean and median"], stock: ["Sisa stok", "Stock levels"],
  weighted: ["Rata-rata tertimbang", "Weighted mean"],
};
const root = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + data.revision + "/evals/";

export function FieldResults({ lang }: {lang: Lang}) {
  const id = lang === "id";
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState(0);
  const fmt = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US", {maximumFractionDigits: 1});
  const model = data.runs[index];
  const sql = mode === 2;
  const direct = mode === 0 ? model.overall : model.split.project;
  const group = sql ? model.sql : direct;
  const total = mode === 0 ? data.cases : model.split.project.guide.cases;
  const url = root + (sql ? "focus19/" : "math19/");
  const labels = id ? ["Tanpa panduan", "Dengan panduan"] : ["Without guide", "With guide"];
  const modes = id ? ["Semua", "Proyek", "SQLite"] : ["All cases", "Project", "SQLite"];
  const rows = sql ? Object.entries(model.sql.base.by_topic).map(([key,n]) => ({
    key, base:n, guide:model.sql.guide.by_topic[key as keyof typeof model.sql.guide.by_topic], cases:18
  })) : Object.entries(model.topic).filter(([k]) => !mode || k in model.sql.base.by_topic)
    .map(([key,r])=>({key,base:r.base.correct,guide:r.guide.correct,cases:r.guide.cases}));
  const calibration = model.calibration;
  const savings = (level: "quick" | "standard") => fmt(100*(1-data.context.current[level]/data.context.previous[level]));
  const delta = group.guide.correct - group.base.correct;
  return <>
    <section id="field-results" className="field-report" aria-labelledby="field-heading">
      <span className="guide-eyebrow">v{sql ? data.previous_version : data.version} · Codex CLI · {total} {id ? "kasus" : "cases"}</span>
      <h2 id="field-heading">{id ? "Seberapa tepat hasil hitung AI?" : "How accurate are the calculations?"}</h2>
      <p>{id ? "Satu kasus lulus jika ketiga angkanya tepat. Bandingkan 504 kasus tanpa alat, atau pilih Proyek dan SQLite untuk melihat 108 kasus yang sama dengan dua cara hitung."
        : "A case passes when all three numbers match. Explore 504 cases without tools, or switch between Project and SQLite to compare two methods on the same 108 cases."}</p>
      <div className="bench-controls">
        <div role="group" aria-label={id ? "Data dan metode" : "Cases and method"}>
          {modes.map((label,i)=><button type="button" key={label} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}
        </div>
        <div role="group" aria-label="Model">{data.runs.map((run, i) =>
          <button type="button" key={run.model} aria-pressed={index === i} onClick={() => setIndex(i)}>{run.model.toUpperCase()}</button>)}</div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="field-outcome">
        {[group.base, group.guide].map((row, i) => <div key={labels[i]}>
          <span>{labels[i]}</span>
          <strong>{row.correct} <small>/ {total} · {fmt(row.correct/total*100)}%</small></strong>
          <div className="bench-meter"><i style={{width: row.correct / total * 100 + "%"}} /></div>
          {"fields" in row && <small className="math-score">{fmt(row.fields)} / {fmt(total*3)} {id ? "angka tepat" : "correct numbers"}</small>}
          <small>{fmt(row.tokens)} {id ? "token" : "tokens"} · {fmt(row.elapsed_ms / 1000)} {id ? "detik" : "s"}</small>
          {"tokens_per_correct" in row && row.tokens_per_correct != null &&
            <small className="math-score">{fmt(row.tokens_per_correct)} {id ? "token per jawaban tepat" : "tokens per correct answer"}</small>}
        </div>)}
        <p><b>{id?"Perubahan skor":"Score change"} {delta>0?"+":""}{delta} / {total}</b>{" · "}
          {sql ? (id ? "Arsip v19.1.0. Model menulis enam kueri. Setiap kueri dijalankan pada 18 kumpulan data."
            : "Archived v19.1.0 results. The model wrote six queries. Each ran on 18 datasets.")
            : (id ? `Tanpa alat. Dengan panduan, ${direct.gains} jawaban berubah menjadi tepat dan ${direct.losses} berubah menjadi salah.`
              : `No tools. With the guide, ${direct.gains} answers became correct and ${direct.losses} became incorrect.`)}</p>
      </div>
      <details className="field-breakdown">
        <summary>{id ? "Lihat hasil per pekerjaan" : "Compare task types"}<ChevronDown size={17} aria-hidden /></summary>
        <table><caption>{id ? "Jawaban tepat per kelompok" : "Correct answers by task"}</caption>
          <thead><tr><th scope="col">{id ? "Pekerjaan" : "Task"}</th>{labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{rows.map(({key,base,guide,cases}) =>
            <tr key={key}><th scope="row">{topics[key][id ? 0 : 1]}</th>{[base,guide].map((n,i)=>
              <td key={i}>{n} / {cases}<div className="bench-meter"><i style={{width:n/cases*100+"%"}} /></div></td>)}</tr>)}</tbody>
        </table>
        <p>{sql ? (id?"Waktu dan token hanya mencakup pembuatan kueri.":"Time and tokens cover query generation only.")
          : (id?"Kami menguji 108 kasus proyek dan 396 contoh sintetis. Satu respons dengan format salah menggagalkan seluruh kelompok dalam permintaan itu."
            :"We tested 108 project cases and 396 synthetic examples. An invalid response fails the entire batch in that request.")}</p>
      </details>
      {!mode && <details className="math-groups">
        <summary>{id?"Kasus proyek dan soal sintetis":"Project and synthetic cases"}<ChevronDown size={17} aria-hidden /></summary>
        <table><caption>{id?"Jumlah kasus dengan tiga angka tepat":"Cases with all three numbers correct"}</caption>
          <thead><tr><th scope="col">{id?"Kelompok":"Group"}</th>{labels.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{([model.split.project, model.split.synthetic, model.split.reserved]).map((s,i)=>
            <tr key={i}><th scope="row">{(id?["Proyek","Sintetis","Cadangan sintetis"]:["Project","Synthetic","Held-out synthetic"])[i]}</th>
              <td>{s.base.correct} / {s.base.cases}</td><td>{s.guide.correct} / {s.guide.cases}</td></tr>)}</tbody>
        </table>
        <p>{id?"Soal cadangan mencakup stok dan rata-rata tertimbang. Keduanya dipisahkan dari penyetelan panduan. Hasil pada data sintetis belum tentu berlaku untuk pekerjaan lain."
        :"The inventory and weighted mean tasks were set aside from tuning. Synthetic results may not generalize to other work."}</p>
      </details>}
      <details className="math-trend">
        <summary>{id?"Riwayat 108 kasus proyek tanpa alat":"History of 108 project cases without tools"}<ChevronDown size={17} aria-hidden /></summary>
        {model.history.map((n,i)=><div className="math-trend-row" key={i}>
          <span>v19.{i}.0</span><div className="bench-meter"><i style={{width:n/108*100+"%"}} /></div><b>{n} / 108</b>
        </div>)}
        <p>{id?"Hasil dengan panduan pada tiga waktu berbeda. Variasi model juga dapat memengaruhi skor.":"Guided results from three separate runs. Model variability can affect scores."}</p>
        <p>{id
          ? `Pada permintaan nonnumerik yang sama di 37 skill, instruksi mode cepat lebih pendek ${savings("quick")}% dan mode standar ${savings("standard")}% dari v19.1.0. Pengukuran ini memakai jumlah karakter. Konsumsi token aktual tercantum di atas.`
          : `For the same non-numerical task across 37 skills, quick instructions were ${savings("quick")}% shorter and standard instructions ${savings("standard")}% shorter than v19.1.0 by character count. Actual token totals appear above.`}</p>
        {model.model === data.medium.model && <p>{id
          ? `Pada uji tambahan tanpa alat dengan penalaran sedang, hasil model ini mencapai ${data.medium.project.base.correct}/108 tanpa panduan dan ${data.medium.project.guide.correct}/108 dengan panduan. Uji utama memakai penalaran rendah.`
          : `At medium reasoning effort this model scored ${data.medium.project.base.correct}/108 without the guide and ${data.medium.project.guide.correct}/108 with it in an additional tool-free run. The main run used low effort.`}</p>}
      </details>
      <details className="math-confidence">
        <summary>{id?"Kapan hasil perlu diperiksa lagi?":"When should you double-check?"}<ChevronDown size={17} aria-hidden /></summary>
        <p>{id ? `Dalam uji privat terpisah, ${calibration.valid} dari ${calibration.attempts} jawaban memiliki format yang dapat dinilai. Dari jumlah itu, ${calibration.correct} tepat dan ${calibration.high_confidence_errors} salah meski model menyatakan keyakinan minimal 90%. Periksa satuan, penyebut dan aturan pembulatan sebelum memakai angka.`
        : `In a separate private test, ${calibration.valid} out of ${calibration.attempts} answers had a valid format. Of those, ${calibration.correct} were correct and ${calibration.high_confidence_errors} were wrong despite at least 90% stated confidence. Check units, denominators and rounding before relying on a result.`}</p>
        <table><caption>{id?"Uji ukuran kelompok dengan dua pengulangan pada soal perbandingan skor":"Batch sizes on a score comparison task, two runs each"}</caption>
          <thead><tr>{(id?["Kasus","Uji 1","Uji 2","Sama"]:["Cases","Run 1","Run 2","Same"]).map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>{model.batches.map(b=><tr key={b.size}><th scope="row">{b.size}</th>
            <td>{b.results[0]}</td><td>{b.results[1]}</td><td>{b.stable}</td></tr>)}</tbody>
        </table>
        <p>{id?"Uji 1 dan 2 menunjukkan jumlah jawaban tepat. Kolom terakhir menghitung jawaban yang identik, termasuk jawaban yang salah."
          :"Runs 1 and 2 show correct counts. The last column counts identical responses, including identical errors."}</p>
      </details>
      <MathPractice lang={lang} />
      <p className="field-caption">{id
        ? `Secara terpisah, 37 skill lulus ${fmt(data.checks)} pemeriksaan otomatis. Hasil model hanya berlaku untuk tugas hitung yang diuji. Biaya tidak tersedia.`
        : `Separately, 37 skills passed ${fmt(data.checks)} automated checks. Model results apply only to the tested calculations. Billing data was unavailable.`}</p>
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
