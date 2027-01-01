"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import data from "./overlap-results.json";

const lists = [
  ["01", "01", "P", "Z", null],
  ["1", "P", "p", "Z"],
  ["01", "p", "P", "P"],
];
const codes = Array.from(new Set(lists.flat())).filter((code): code is string => code !== null);
const rules = [
  { id: "Ketiganya", en: "All three", test: (n: number) => n === 3 },
  { id: "Tepat dua", en: "Exactly two", test: (n: number) => n === 2 },
  { id: "Minimal dua", en: "At least two", test: (n: number) => n >= 2 },
];
const benchmarks = [
  ["triple", "Ketiganya, tepat dua, minimal dua", "All three, exactly two, at least two"],
  ["regions", "Kode eksklusif per kelompok", "Exclusive group membership"],
  ["long", "Daftar panjang", "Long lists"],
  ["membership", "Soal tiga daftar terdahulu", "Earlier three-list tasks"],
  ["domain", "Satu soal per skill", "One task per skill"],
  ["limits", "Batas nilai", "Thresholds"],
  ["main", "Hitungan umum", "General arithmetic"],
] as const;
const url = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + data.revision + "/evals/overlap19/";

function ListExample({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [choice, setChoice] = useState(0);
  const selected = codes.filter(code => rules[choice].test(lists.filter(list => list.includes(code)).length));
  const explanation = id ? [
    "Hanya P yang ada di A, B, dan C. Kemunculan P kedua di C tidak menambah jumlahnya.",
    "01 ada di A dan C, Z di A dan B, p di B dan C. P ada di ketiganya sehingga tidak ikut dihitung.",
    "Gabungkan tiga kode yang ada di tepat dua daftar dengan P. Setiap kode masuk sekali.",
  ] : [
    "Only P is in A, B and C. Its second appearance in C does not increase the count.",
    "01 is in A and C, Z in A and B, p in B and C. P appears in all three so it is excluded.",
    "Combine the three codes found in exactly two lists with P. Count each code once.",
  ];
  return <div className="overlap-lab">
    <div>
      <span className="guide-eyebrow">{id ? "Coba dengan tiga daftar" : "Try three lists"}</span>
      <div className="overlap-lists">
        {lists.map((list, i) => <div key={i}><b>{"ABC"[i]}</b>
          {list.map((code, j) => <code key={j} data-hit={code !== null && selected.includes(code)}>{code ?? "null"}</code>)}
        </div>)}
      </div>
      <small>{id ? "Bedakan 01 dari 1, serta P dari p. Abaikan null." : "Keep 01 and 1 distinct, and P and p. Ignore null."}</small>
    </div>
    <div>
      <div className="math-options" role="group" aria-label={id ? "Syarat keanggotaan" : "Membership rule"}>
        {rules.map((rule,i) => <button key={rule.en} type="button" aria-pressed={i===choice}
          onClick={() => setChoice(i)}>{rule[lang]}</button>)}
      </div>
      <div className="overlap-answer" role="status" aria-atomic="true">
        <strong>{selected.length} {id ? "kode unik" : selected.length === 1 ? "distinct code" : "distinct codes"}</strong>
        <span>{selected.join(" · ")}</span>
        <p>{explanation[choice]}</p>
      </div>
    </div>
  </div>;
}

export function OverlapResults({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const { sections, schema_test: schema, follow_up: follow } = data;
  const fresh = sections.fresh;
  const number = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US");
  return <section className="field-report overlap-report" id="overlap-results" aria-labelledby="overlap-heading">
    <span className="guide-eyebrow">v{data.version} · GPT-6 Luna · {id ? "Penalaran tinggi" : "High reasoning"}</span>
    <h2 id="overlap-heading">{id ? "Kode mana yang muncul di beberapa daftar?" : "Which codes appear on more than one list?"}</h2>
    <p>{id ? "Pilih syarat untuk melihat kode yang dihitung. Satu kode bisa muncul berulang dalam daftar yang sama dan tetap dihitung sekali."
      : "Choose a rule to see which codes count. Repeated entries in the same list still count just once."}</p>
    <ListExample lang={lang} />
    <h3>{id ? "Hasil GPT-6 tanpa alat" : "GPT-6 results without tools"}</h3>
    <p>{id ? `Pada ${fresh.base.cases} soal irisan baru, ${fresh.base.correct} jawaban biasa dan ${fresh.guide.correct} jawaban berpanduan tepat. Ketiga angka harus benar dan urut. Pemeriksa terpisah menilai hasil setelah model menjawab.`
      : `On ${fresh.base.cases} new overlap tasks, ${fresh.base.correct} plain and ${fresh.guide.correct} guided answers passed. A separate checker verified all three numbers and their order after the model answered.`}</p>
    <table className="overlap-scores">
      <caption>{id ? "Dua baris pertama mencakup 74 soal baru. Setiap baris berikutnya memakai kumpulan soal terpisah." :
        "The first two rows cover the 74 new tasks. Each remaining row uses a separate task set."}</caption>
      <thead><tr><th scope="col">{id ? "Soal" : "Task"}</th><th scope="col">{id ? "Biasa" : "Plain"}</th>
        <th scope="col">{id ? "Panduan" : "Guided"}</th></tr></thead>
      <tbody>{benchmarks.map(([name, local, english]) => <tr key={name}>
        <th scope="row">{id ? local : english}</th>
        {(["base","guide"] as const).map(mode => {
          const row = sections[name][mode];
          return <td key={mode}><b>{row.correct}</b> / {row.cases}
            <div className="bench-meter" aria-hidden><i style={{width:(row.correct / row.cases * 100) + "%"}} /></div>
          </td>;
        })}
      </tr>)}</tbody>
    </table>
    <details>
      <summary>{id ? "Apakah memisahkan soal membantu?" : "Does sending cases separately help?"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? `Setiap daftar panjang berisi 12–16 entri. Dengan panduan yang sama, hasilnya ${follow.batch.correct}/37 dalam ${follow.batch.batches} permintaan dan ${follow.single.correct}/37 dalam ${follow.single.batches} permintaan terpisah. Token yang tercatat masing-masing ${number(follow.batch.tokens)} dan ${number(follow.single.tokens)}. Ini uji ulang dengan data yang sama.`
        : `Long lists contained 12–16 entries each. The same guide scored ${follow.batch.correct}/37 in ${follow.batch.batches} requests and ${follow.single.correct}/37 in ${follow.single.batches} individual requests. Recorded tokens were ${number(follow.batch.tokens)} and ${number(follow.single.tokens)} respectively. Both runs used the same cases.`}</p>
    </details>
    <details>
      <summary>{id ? "Seberapa besar pengaruh format?" : "How much does the format matter?"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? `Kami mengulang 37 soal tiga daftar dengan teks panduan v19.3 yang sama. Permintaan JSON lewat teks menghasilkan ${schema.text.correct}/37 jawaban tepat. Ketika aplikasi juga mewajibkan skema, hasilnya ${schema.schema.correct}/37. Gunakan skema jika dibutuhkan untuk membaca jawaban, lalu periksa angkanya.`
        : `We repeated 37 three-list tasks with the same v19.3 wording. Requesting JSON in text scored ${schema.text.correct}/37. Enforcing a schema as well scored ${schema.schema.correct}/37. Use a schema when needed for parsing and check the numbers separately.`}</p>
    </details>
    <details>
      <summary>{id ? "Cara membaca hasil uji" : "How to interpret the results"}<ChevronDown size={17} aria-hidden /></summary>
      <p>{id ? `Pada ${sections.project.base.cases} soal proyek yang termasuk dalam 504 hitungan umum, jawaban tepat turun dari ${sections.project.base.correct} ke ${sections.project.guide.correct}. Periksa kembali langkah pembulatan dan batas nilai sebelum memakai hasilnya.`
        : `On the ${sections.project.base.cases} project cases included in the 504 general tasks, correct answers fell from ${sections.project.base.correct} to ${sections.project.guide.correct}. Double-check rounding and thresholds before relying on the results.`}</p>
      <p>{id ? `GPT-6 menjawab soal yang sama dengan dan tanpa panduan singkat. Keduanya meminta JSON melalui teks. Pada soal baru, ${fresh.gains} jawaban berubah menjadi tepat dan ${fresh.losses} menjadi salah. Satu respons yang ditolak menggagalkan seluruh soal di dalamnya. Satu pengukuran per kondisi belum cukup untuk memastikan hasil akan terulang.`
        : `GPT-6 answered the same tasks with and without a brief guide. Both conditions requested JSON in text. On the new tasks, ${fresh.gains} answers became correct and ${fresh.losses} became incorrect. Rejected responses fail every case in them. Each condition was observed once, so the result may vary.`}</p>
    </details>
    <div className="film-links">
      <a className="skill-inline" href={url+"README.md"}>{id ? "Metode dan contoh" : "Method and examples"} <ArrowUpRight size={16} /></a>
      <a className="skill-inline" href={url+"report.json"}>{id ? "Laporan lengkap" : "Full report"} <ArrowUpRight size={16} /></a>
      <a className="skill-inline" href="#count-results">{id ? "Arsip v19.3" : "v19.3 archive"} ↓</a>
    </div>
  </section>;
}
