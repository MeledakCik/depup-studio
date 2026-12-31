"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import data from "./action-benchmark.json";
import foundation from "./foundation.json";

const report = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + foundation.revision + "/evals/release19/";
const models = [["mini", "MiniLM L6"], ["multi", "MiniLM L12"]] as const;

export function ActionBenchmark({ lang, skill, choose }: {
  lang: Lang; skill: SkillId; choose: (key: SkillId) => void;
}) {
  const id = lang === "id";
  const [model, setModel] = useState<string>("mini");
  const [host, setHost] = useState("codex");
  const [sort, setSort] = useState<"selected" | "errors">("selected");
  const series = data.runs.filter(r => r.model === model && r.host === host);
  const item = data.skills[skill];
  const count = item.attempts_per_condition;
  const title = catalog.find(s => s.id === skill)!.name;
  const value = (key: SkillId) => {
    const row = data.skills[key];
    return sort === "selected" ? row.selected : row.attempts_per_condition - row.guided;
  };
  const top = [...catalog].sort((a,b) => value(b.id) - value(a.id)).slice(0, 5);
  const number = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US", {maximumFractionDigits: 1});
  return <section className="action-bench" id="plan-results" aria-labelledby="plan-title">
    <span className="guide-eyebrow">v{data.measured_version} · {data.tasks} {id ? "tugas simulasi" : "sample tasks"}</span>
    <h3 id="plan-title">{id ? "Apakah panduan membantu memilih langkah kerja?" : "Do guides help select a plan?"}</h3>
    <p>{id ? "Dua model lokal memilih satu dari 37 rencana. Bandingkan hasil saat model hanya membaca tindakan dengan saat model juga melihat masukan, keluaran, dan cara memeriksa hasil." :
      "Two local models picked one of 37 plans. Compare action text alone with a guide that adds inputs, outputs and checks."}</p>
    <div className="bench-controls">
      <div role="group" aria-label="Model">{models.map(([key, label]) =>
        <button type="button" key={key} aria-pressed={model===key} onClick={() => setModel(key)}>{label}</button>)}</div>
      <div role="group" aria-label={id ? "Salinan panduan" : "Guide layout"}>{["codex", "claude"].map(key =>
        <button type="button" key={key} aria-pressed={host===key} onClick={() => setHost(key)}>{key==="codex"?"Codex":"Claude"}</button>)}</div>
    </div>
    <div className="bench-compare" aria-live="polite">
      {series.map(row => <div key={row.condition}>
        <span>{row.condition==="base" ? (id?"Tindakan saja":"Action only") : (id?"Dengan panduan":"With guide")}</span>
        <strong>{row.first}<small> / {data.tasks} {id?"tepat":"correct"}</small></strong>
        <div className="bench-meter" aria-hidden="true"><i style={{width: row.first/data.tasks*100+"%"}} /></div>
        <small>{number(row.query_ms)} ms · {number(row.index_tokens)} {id?"token indeks":"index tokens"}</small>
      </div>)}
    </div>
    <p className="bench-note">{id ? "Codex dan Claude memakai teks panduan yang sama. Waktu di atas mencakup 111 pencarian lokal. Pengujian ini tidak menjalankan tugas di aplikasi atau mengukur kualitas jawaban akhir." :
      "The Codex and Claude layouts contain the same text. Times cover 111 local searches. This test did not run tasks in either app or grade final answers."}</p>
    <details>
      <summary>{id?"Lihat hasil per skill":"Explore individual skills"}</summary>
      <p>{id?"Gabungan kedua model dan kedua salinan panduan. Setiap skill memiliki tiga tugas, masing-masing diulang empat kali. Ini data uji, bukan aktivitas pengguna." :
        "Both models and both guide layouts combined. Each skill has three tasks repeated four times each. Counts come from the benchmark. No user activity is tracked."}</p>
      <div aria-live="polite" className="bench-focus">
        <strong>{title}</strong>
        <p>{id ? `Tepat ${item.guided}/${count} dengan panduan dan ${item.base}/${count} dengan tindakan saja. Ada ${count-item.guided} pilihan keliru dengan panduan.` :
          `Correct on ${item.guided}/${count} with the guide and ${item.base}/${count} with the action alone. The guided condition missed ${count-item.guided} times.`}</p>
        <small>{number(item.guided_tokens)} {id?"token kueri":"query tokens"} · {number(item.guided_ms)} ms</small>
      </div>
      <div className="bench-controls"><div role="group" aria-label={id?"Urutan":"Ranking"}>
        <button type="button" aria-pressed={sort==="selected"} onClick={() => setSort("selected")}>{id?"Sering dipilih":"Most selected"}</button>
        <button type="button" aria-pressed={sort==="errors"} onClick={() => setSort("errors")}>{id?"Sering terlewat":"Most missed"}</button>
      </div></div>
      <ol>{top.map(row => <li key={row.id}><button type="button" aria-pressed={skill===row.id}
        onClick={() => choose(row.id)}><span>{row.name}</span><strong>{value(row.id)}</strong></button></li>)}</ol>
      <p>{id ? "Pilih nama di atas atau gunakan pencarian skill di awal bagian ini. Biaya API tercatat nol. Biaya komputasi lokal belum diukur." :
        "Select a name above or use the skill picker at the start of this section. API cost was zero. Local compute costs were not measured."}</p>
    </details>
    <div className="film-links">
      <a className="skill-inline" href={report+"README.md"}>{id?"Metode dan kompatibilitas":"Method and compatibility"} ↗</a>
      <a className="skill-inline" href={report+"report.json"}>{id?"Data lengkap":"Full results"} ↗</a>
    </div>
  </section>;
}
