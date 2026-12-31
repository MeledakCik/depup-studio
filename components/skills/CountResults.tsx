"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import data from "./count-results.json";

const topics = [
  ["main", "Uji ulang", "Retest"],
  ["classify", "Bersyarat", "Conditions"],
  ["sets", "Data unik", "Distinct keys"],
  ["domain", "Per skill", "By skill"],
  ["limits", "Batas baru", "New limits"],
  ["membership", "Tiga daftar", "Three lists"],
] as const;

const root = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + data.revision + "/evals/count19/";

export function CountResults({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [effort, setEffort] = useState(0);
  const [choice, setChoice] = useState(0);
  const current = data.runs[effort];
  const [key, local, english] = topics[choice];
  const result = current.sections[key];
  const total = result.base.cases;
  const diff = result.guide.correct - result.base.correct;
  const comparable = result.comparable;
  const fmt = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US", { maximumFractionDigits: 1 });
  const explanation = {
    main: id ? "108 kasus proyek dan 396 contoh sintetis dari uji sebelumnya." : "108 project cases and 396 synthetic examples from the previous test.",
    classify: id ? "Bagian dari 504 kasus. Hitung baris yang lolos syarat dan periksa nilai yang tepat di batas." : "Part of the 504 cases. Count qualifying rows and check exact boundary values.",
    sets: id ? "Bagian dari 504 kasus. Hitung kode dan dependensi setelah menghapus pengulangan dalam tiap kelompok." : "Part of the 504 cases. Count codes and dependencies after removing repeats within each group.",
    domain: id ? "Satu soal berbeda untuk tiap skill. Hanya kemampuan menghitung yang diuji." : "One distinct question for each skill. This tests arithmetic only.",
    limits: id ? "37 kasus baru. Abaikan baris nonaktif dan nilai kosong. Hitung setiap baris berulang, termasuk nilai 0 dan 3 dalam rentang." : "37 new cases. Ignore inactive rows and missing values. Count repeated rows and include both 0 and 3 in the range.",
    membership: id ? "37 kasus baru. Kode 01 dan 1 berbeda. Kode yang muncul di tiga daftar dihitung sekali untuk syarat minimal dua daftar." : "37 new cases. Codes 01 and 1 are distinct. A code on all three lists counts once toward the two-or-more rule.",
  };

  return <section className="field-report count-report" id="count-results" aria-labelledby="count-heading">
    <span className="guide-eyebrow">v{data.version} · {data.model.toUpperCase()} · Codex CLI</span>
    <h2 id="count-heading">{id ? "Seberapa tepat GPT-6 menghitung tanpa alat?" : "How accurate is GPT-6 without tools?"}</h2>
    <p>{id ? "Bandingkan jawaban biasa dengan jawaban yang memakai panduan dan format JSON wajib. Ketiga angka harus tepat dan urut agar satu kasus lulus."
      : "Compare a plain request with guidance and an enforced JSON format. All three numbers must be correct and in order for a case to pass."}</p>
    <div className="count-toolbar">
      <div className="math-options" role="group" aria-label={id ? "Kelompok soal" : "Task group"}>
        {topics.map(([name, a, b], i) => <button type="button" key={name} onClick={() => setChoice(i)}
          aria-pressed={i === choice}>{id ? a : b}</button>)}
      </div>
      <div className="count-level">
        <span>{id ? "Penalaran" : "Reasoning"}</span>
        <div className="math-options" role="group" aria-label={id ? "Tingkat penalaran" : "Reasoning effort"}>
          {data.runs.map((run,i) => <button type="button" key={run.effort} aria-pressed={i === effort}
            onClick={() => setEffort(i)}>{run.effort === "high" ? (id ? "Tinggi" : "High") : (id ? "Rendah" : "Low")}</button>)}
        </div>
      </div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p><b>{id ? local : english}</b> · {explanation[key]}</p>
      <div className="count-scores">
        {([result.base, result.guide]).map((row,i) => <div key={i}>
          <span>{i ? (id ? "Panduan + format" : "Guide + format") : (id ? "Permintaan biasa" : "Plain request")}</span>
          <strong>{row.correct} <small>/ {total} · {fmt(100*row.correct/total)}%</small></strong>
          <div className="bench-meter"><i style={{width: row.correct/total*100+"%"}} /></div>
          <small>{fmt(row.fields)} / {fmt(3*total)} {id ? "angka tepat" : "correct numbers"}</small>
          <small>{row.valid} / {row.batches} {id ? "respons diterima" : "accepted responses"}</small>
        </div>)}
      </div>
      <p className="count-delta"><b>{diff>0?"+":""}{diff} {id ? "kasus tepat" : "correct cases"}</b> · {id ?
        `${result.gains} jawaban berubah menjadi tepat, ${result.losses} menjadi salah.` :
        `${result.gains} answers became correct and ${result.losses} became incorrect.`}</p>
    </div>
    <details className="count-advice">
      <summary>{id ? "Cara memilih format jawaban" : "Choosing an answer format"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? "Mulai dengan pertanyaan singkat pada penalaran tinggi. Jika jawaban akan dibaca aplikasi, tentukan ID dan jumlah angka yang diharapkan. Periksa isi setiap angka meskipun formatnya sudah sesuai." :
        "Start with a short question at high reasoning effort. If an app will read the answer, specify each ID and the expected number of fields. Check the values even when the format is valid."}</p>
      <p>{id ? "Coba hitung kode unik di A saja, di A dan B, lalu di setidaknya dua daftar. Bedakan huruf besar dan pertahankan nol di depan." :
        "Count distinct codes in A only, in both A and B, then in at least two lists. Preserve case and leading zeros."}</p>
      <div className="count-sample"><code>A = [“01”, “01”, “1”, “P”]</code><code>B = [“P”, “p”, “P”]</code><code>C = [“P”, “p”]</code></div>
      <p>{id ? "Hasilnya 2, 1, 2. Kode 01 dan 1 hanya ada di A. Kode P ada di A dan B. Kode P dan p masing-masing ada di minimal dua daftar." :
        "The result is 2, 1, 2. Only A contains 01 and 1. Both A and B contain P. The codes P and p each appear on at least two lists."}</p>
    </details>
    <details className="count-method">
      <summary>{id ? "Format, waktu, dan cara menilai" : "Format, timing and scoring"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? "Satu respons bisa berisi beberapa kasus. Format salah atau kejadian tak terduga dari aplikasi menggagalkan semua kasus dalam respons itu. Angka yang benar tetap perlu diperiksa terpisah." :
        "A response can contain several cases. Invalid format or unexpected application events fail the entire response. The numbers are checked separately."}</p>
      <table>
        <caption>{id ? "Hasil untuk kelompok pilihan" : "Results for the selected group"}</caption>
        <thead><tr><th scope="col">{id?"Ukuran":"Measure"}</th><th scope="col">{id?"Biasa":"Plain"}</th><th scope="col">{id?"Panduan":"Guided"}</th></tr></thead>
        <tbody>
          {([
            [id ? "Format salah" : "Bad format", (r) => r.batches-r.valid-r.rejected],
            [id ? "Kejadian tak terduga" : "Unexpected events", (r) => r.rejected],
            [id ? "Ulangan teknis" : "Technical retries", (r) => r.retries],
            [id ? "Token tercatat" : "Recorded tokens", (r) => r.tokens],
            [id ? "Total detik" : "Total seconds", (r) => r.elapsed_ms/1000],
          ] as [string, (row: typeof result.base) => number][]).map(([label, value]) => <tr key={label}>
            <th scope="row">{label}</th><td>{fmt(value(result.base))}</td><td>{fmt(value(result.guide))}</td>
          </tr>)}
        </tbody>
      </table>
      <p>{id ? `Pada ${comparable.cases} kasus dengan respons yang diterima di kedua sisi, hasil tepat berjumlah ${comparable.base} tanpa panduan dan ${comparable.guide} dengan panduan. Waktu mencakup percobaan ulang. Sebagian penggunaan token belum tercatat.`
        : `Among ${comparable.cases} cases accepted on both sides, ${comparable.base} were correct without guidance and ${comparable.guide} with guidance. Timings include retries. Some token counts are unavailable.`}</p>
    </details>
    <details className="count-follow">
      <summary>{id ? "Apa yang berubah jika soal dipisah?" : "What if each case is sent separately?"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? "Uji lanjutan memakai penalaran rendah, satu kasus per permintaan, dan aturan lebih spesifik. Soalnya sama dengan 74 kasus baru. Dampak kedua perubahan ini belum bisa dipisahkan." :
        "This follow-up used low reasoning effort, one case per request and more specific rules. It reused the 74 new cases. The effects of the two changes cannot be separated."}</p>
      <table><caption>{id ? "Kasus tepat dari 37 soal per jenis" : "Correct cases out of 37 per task"}</caption>
        <thead><tr><th scope="col">{id?"Jenis":"Task"}</th><th scope="col">{id?"Grup":"Batch"}</th><th scope="col">{id?"Tunggal":"Single"}</th></tr></thead>
        <tbody>{(["limits","membership"] as const).map((name,i) => {
          const row = data.follow_up[name];
          return <tr key={name}><th scope="row">{topics[i+4][id?1:2]}</th><td>{row.batch.correct}</td><td>{row.single.correct}</td></tr>;
        })}</tbody>
      </table>
      <p>{id?"Permintaan bertambah dari 10 menjadi 74. Pisahkan soal yang sulit bila ketepatan lebih penting daripada jumlah permintaan." :
        "Requests increased from 10 to 74. Consider splitting complex cases when accuracy matters more than request count."}</p>
    </details>
    <div className="film-links">
      <a href={root+"README.md"} className="skill-inline">{id?"Metode dan contoh":"Method and examples"} <ArrowUpRight size={16} /></a>
      <a href={root+"report.json"} className="skill-inline">{id?"Data lengkap":"Full results"} <ArrowUpRight size={16} /></a>
      <a href="#field-results" className="skill-inline">{id?"Arsip dan latihan":"Archive and practice"} ↓</a>
    </div>
  </section>;
}
