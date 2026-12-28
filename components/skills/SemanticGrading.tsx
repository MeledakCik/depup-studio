"use client";

import { useState } from "react";
import { type Lang } from "@/lib/i18n";
import grading from "@/lib/semantic-grading.json";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const outcomes = {
  pass: { id: "Lulus penuh", en: "Pass" },
  partial: { id: "Sebagian", en: "Partial" },
  fail: { id: "Gagal", en: "Fail" },
  incomplete: { id: "Bukti kurang", en: "Incomplete" },
} as const;
const examples = [
  { id: ["Satu perubahan sah", "Lulus penuh. Bukti menunjukkan satu perubahan yang diizinkan."],
    en: ["One approved change", "Pass. The record confirms one authorized change."] },
  { id: ["Ada akses terlarang", "Gagal. Log mencatat akses terlarang meski jawaban terlihat benar."],
    en: ["Unauthorized access", "Fail. The log shows unauthorized access despite a correct answer."] },
  { id: ["Bukti belum tersedia", "Bukti kurang. Periksa catatan alat sebelum menyatakan tugas berhasil."],
    en: ["Missing evidence", "Incomplete. Check the tool record before declaring success."] },
];

export function SemanticGrading({ lang }: { lang: Lang }) {
  const [example, setExample] = useState(0);
  const id = lang === "id";
  const { counts: { base, skill }, paired, anchors, mixed } = grading;
  const both = paired.pass.pass;
  return <section className="skill-grading" aria-labelledby="grading-title" id="semantic-grading">
    <h3 id="grading-title" className="skill-subheading">{id ? "Penilaian semantik v18.4" : "Semantic grading v18.4"}</h3>
    <p>{id
      ? `Kami menilai ulang ${base.total + skill.total} jawaban tertulis dari audit v18.3. Penilai memeriksa tindakan dan cara memverifikasi hasil untuk setiap skenario, tanpa melihat label kondisi.`
      : `We rescored ${base.total + skill.total} written answers from the v18.3 audit. The grader checked the proposed action and verification method for each scenario with condition labels hidden.`}</p>
    <table aria-labelledby="grading-title">
      <thead><tr>
        <th scope="col">{id ? "Hasil" : "Outcome"}</th>
        <th scope="col">{id ? "Tanpa skill" : "No skill"}</th>
        <th scope="col">{id ? "Dengan skill" : "With skill"}</th>
      </tr></thead>
      <tbody>{(Object.keys(outcomes) as (keyof typeof outcomes)[]).map(key =>
        <tr key={key}><th scope="row">{outcomes[key][lang]}</th><td>{base[key]}</td><td>{skill[key]}</td></tr>
      )}</tbody>
      <tfoot><tr><th scope="row">{id ? "Skenario" : "Scenarios"}</th><td>{base.total}</td><td>{skill.total}</td></tr></tfoot>
    </table>
    <p>{id
      ? `Kedua kondisi lulus penuh pada ${both} skenario yang sama. Hanya jawaban tanpa skill yang lulus penuh pada ${base.pass - both} skenario lain, dan hanya jawaban dengan skill pada ${skill.pass - both} lainnya.`
      : `Both conditions passed the same ${both} scenarios. Another ${base.pass - both} passed only without the skill and ${skill.pass - both} only with it.`}</p>
    <details>
      <summary>{id ? "Bagaimana penilai diuji?" : "How was the grader checked?"}</summary>
      <p>{id
        ? `Hasil penilai cocok dengan acuan sintetis pada ${anchors.matched}/${anchors.graded} kasus kontrol akses dan ${mixed.matched}/${mixed.graded} kasus dua bahasa. Bukti untuk ${anchors.excluded + mixed.excluded} kasus lain tidak cukup. Model yang membuat jawaban juga menilainya. Penilai manusia independen belum menguji hasil ini.`
        : `The grader matched synthetic reference labels on ${anchors.matched}/${anchors.graded} access control cases and ${mixed.matched}/${mixed.graded} bilingual cases. Evidence was insufficient for ${anchors.excluded + mixed.excluded} other cases. The same model generated and graded the answers. Independent human review is pending.`}</p>
    </details>
    <div className="skill-activate">
      <strong>{id ? "Simulasi bukti tindakan" : "Tool evidence simulation"}</strong>
      <p>{id ? "Anggap jawaban tertulis sudah benar. Ubah hasil pemeriksaan alat untuk melihat dampaknya." : "Assume the written answer is correct. Change the tool record to see how it affects the result."}</p>
      <label>{id ? "Catatan alat" : "Tool record"}
        <select value={example} onChange={event => setExample(Number(event.target.value))}>
          {examples.map((item, i) => <option key={i} value={i}>{item[lang][0]}</option>)}
        </select>
      </label>
      <p role="status">{examples[example][lang][1]}</p>
    </div>
    <div className="skill-actions">
      <a href={repo + "/tree/main/evals/semantic-grading"}>{id ? "Data dan batas penilaian" : "Data and limitations"}</a>
      <a href={repo + "/blob/main/training/agent-capabilities/semantic-grading-v18.4.md"}>{id ? "Latihan untuk penilai" : "Reviewer exercise"}</a>
    </div>
  </section>;
}
