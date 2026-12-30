"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { SkillId } from "./catalog";
import precision from "./precision.json";
import foundation from "./foundation.json";

const report = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/" + foundation.revision + "/evals/precision/";
const groups = ["all", "id", "en", "near"] as const;
const models = [["mini", "MiniLM L6"], ["multi", "MiniLM L12"]] as const;
const totals = Object.values(precision.skills).reduce((sum, row) =>
  ({ previous: sum.previous + row.previous, current: sum.current + row.current }), { previous: 0, current: 0 });

export function PrecisionResults({ lang, skill, name }: { lang: Lang; skill: SkillId; name: string }) {
  const [group, setGroup] = useState<typeof groups[number]>("all");
  const id = lang === "id";
  const local = precision.skills[skill];
  const labels = id ? ["Semua", "Indonesia", "Inggris", "Tugas mirip"] : ["All", "Indonesian", "English", "Similar tasks"];
  const fmt = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US");
  const examples = precision.models.mini.groups[group].adaptive.attempts;
  return <details className="precision-results">
    <summary>{id ? "Seberapa tepat model memilih skill?" : "How accurately do the models pick a skill?"}</summary>
    <p>{id ? "Dua model lokal mengurutkan 37 skill untuk setiap permintaan. Tabel menunjukkan berapa kali pilihan pertama cocok dengan jawaban acuan."
      : "Two local models ranked 37 skills for each request. The table counts first choices that matched the expected skill."}</p>
    <div role="group" aria-label={id ? "Kelompok skenario" : "Scenario group"} className="precision-filter">
      {groups.map((value, i) => <button type="button" key={value} aria-pressed={value === group}
        onClick={() => setGroup(value)}>{labels[i]}</button>)}
    </div>
    <div aria-live="polite">
      <table>
        <caption>{id ? `Pilihan pertama yang tepat dari ${examples} skenario` : `Correct first choices across ${examples} scenarios`}</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">{id ? "Nama" : "Name"}</th>
          <th scope="col">{id ? "Deskripsi" : "Description"}</th><th scope="col">{id ? "Ringkasan" : "Summary"}</th></tr></thead>
        <tbody>{models.map(([key, label]) => {
          const values = precision.models[key].groups[group];
          return <tr key={key}><th scope="row">{label}</th>
            <td>{values.name.first}</td><td>{values.full.first}</td><td>{values.adaptive.first}</td></tr>;
        })}</tbody>
      </table>
      <p>{id ? "Dengan ringkasan sesuai bahasa, skill yang benar masuk tiga besar pada " : "With summaries in the task language, the correct skill ranked in the top three for "}
        {precision.models.mini.groups[group].adaptive.top3}/{examples} (L6) {id ? "dan" : "and"} {precision.models.multi.groups[group].adaptive.top3}/{examples} (L12).
      </p>
    </div>
    <p>{id ? `Untuk 10 skenario terkait ${name}, ringkasan menghasilkan ${local.routing.mini.adaptive} pilihan pertama yang tepat pada L6 dan ${local.routing.multi.adaptive} pada L12. Salah satu skenario menguji kapan tugas perlu dialihkan ke skill lain.`
      : `Across all 10 scenarios for ${name}, summaries gave ${local.routing.mini.adaptive} correct first choices on L6 and ${local.routing.multi.adaptive} on L12. One scenario requires choosing another skill.`}</p>
    <p>{id ? `Total ${precision.scenarios} skenario berasal dari ${precision.families} kelompok tugas. Kedua model sepakat ${precision.agreement.same} kali dan sama-sama salah ${precision.agreement.same - precision.agreement.correct} kali. Periksa kembali tujuan sebelum memakai saran.`
      : `The ${precision.scenarios} scenarios span ${precision.families} task families. The models agreed ${precision.agreement.same} times, including ${precision.agreement.same - precision.agreement.correct} shared errors. Check the goal before accepting a suggestion.`}</p>
    <p>{id ? `Panjang total panduan inti turun dari ${fmt(totals.previous)} menjadi ${fmt(totals.current)} karakter. Pemakaian token jawaban dan waktu penyelesaian tugas belum diukur untuk versi ini.`
      : `The combined length of the core guides fell from ${fmt(totals.previous)} to ${fmt(totals.current)} characters. Answer token use and task completion time have yet to be measured for this release.`}</p>
    <div className="film-links">
      <a className="skill-inline" href={report + "report.json"}>{id ? "Data pemilihan skill" : "Routing data"} ↗</a>
      <a className="skill-inline" href={report + "review.json"}>{precision.review} {id ? "kasus untuk ditinjau" : "cases for review"} ↗</a>
    </div>
  </details>;
}
