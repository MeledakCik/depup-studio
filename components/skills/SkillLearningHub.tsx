"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const paths = [
  { id: "research", title: { id: "Riset berbasis bukti", en: "Evidence based research" }, skills: ["deep-research-council", "research-data-analysis", "academic-writing"] },
  { id: "agents", title: { id: "Agen dan MCP", en: "Agents and MCP" }, skills: ["ai-llm-engineering", "mcp-server-development", "agent-evaluation-observability"] },
  { id: "mobile", title: { id: "Aplikasi dan aksesibilitas", en: "Apps and accessibility" }, skills: ["ios-development", "android-compose", "accessibility-engineering", "software-testing"] },
  { id: "data", title: { id: "Data dan laporan", en: "Data and reporting" }, skills: ["database-and-storage", "document-intelligence", "business-intelligence"] },
];
const examples = [
  { title: { id: "Draf setelah interupsi", en: "Draft after interruption" }, question: { id: "Aplikasi iOS kembali aktif saat permintaan lama selesai. Apa langkah berikutnya?", en: "An iOS app resumes as an old request finishes. What should happen next?" }, choices: [{ id: "Periksa identitas permintaan dan pulihkan draf", en: "Check request identity and restore the draft" }, { id: "Timpa draf dengan hasil lama", en: "Overwrite the draft with the old result" }], reason: { id: "Hasil harus cocok dengan state aktif dan draf yang tersimpan.", en: "The result must match active state and the saved draft." } },
  { title: { id: "Bukti OCR", en: "OCR evidence" }, question: { id: "Angka pada faktur buram. Apa yang sebaiknya dilakukan?", en: "A digit on an invoice is blurred. What should you do?" }, choices: [{ id: "Tandai untuk tinjauan dengan lokasi halaman", en: "Flag it for review with the page location" }, { id: "Tebak angka dari subtotal", en: "Guess the digit from the subtotal" }], reason: { id: "Lokasi sumber membantu pemeriksa menyelesaikan ketidakpastian.", en: "The source location lets a reviewer resolve uncertainty." } },
  { title: { id: "KPI retensi", en: "Retention KPI" }, question: { id: "Dua kelompok memiliki 1/2 dan 9/98 pengguna aktif. Bagaimana menghitung rasio gabungan?", en: "Two groups have 1/2 and 9/98 active users. How should the combined ratio be calculated?" }, choices: [{ id: "Gabungkan jumlah menjadi 10/100", en: "Combine the counts to get 10/100" }, { id: "Rata-ratakan persentase kelompok", en: "Average the group percentages" }], reason: { id: "Untuk kelompok terpisah, jumlah pembilang dan penyebut terlebih dahulu.", en: "For disjoint groups, sum numerators and denominators first." } },
];

export function SkillLearningHub({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [selected, setSelected] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const example = examples[selected];
  return <>
    <h2>{id ? "Jalur belajar dan kombinasi skill" : "Learning paths and skill combinations"}</h2>
    <p>{id ? "Pilih jalur untuk mempelajari urutan skill dalam satu proyek." : "Choose a path to explore a sequence of skills for one project."}</p>
    <div className="skill-tiers">{paths.map(path => <article key={path.id}>
      <strong>{path.title[lang]}</strong>
      <ol>{path.skills.map(skill => <li key={skill}><Link href={localePath(`/skills/${skill}`, lang)}>{skill}</Link></li>)}</ol>
    </article>)}</div>
    <h3 className="skill-subheading">{id ? "Simulasi keputusan" : "Decision simulation"}</h3>
    <p>{id ? "Latihan pilihan tetap ini berjalan di halaman tanpa model AI." : "This fixed-choice exercise runs in the page without an AI model."}</p>
    <label>{id ? "Pilih latihan" : "Choose an exercise"}{" "}
      <select value={selected} onChange={event => { setSelected(Number(event.target.value)); setAnswer(null); }}>
        {examples.map((item, index) => <option key={index} value={index}>{item.title[lang]}</option>)}
      </select>
    </label>
    <p>{example.question[lang]}</p>
    <div className="skill-feature-list">{example.choices.map((choice, index) =>
      <button className="skill-reference" key={index} type="button" onClick={() => setAnswer(index)}>{choice[lang]}</button>)}</div>
    {answer !== null && <p role="status">{answer === 0 ? (id ? "Tepat. " : "Correct. ") : (id ? "Coba lagi. " : "Try again. ")}{answer === 0 ? example.reason[lang] : ""}</p>}
    <h3 className="skill-subheading">{id ? "Hasil benchmark" : "Benchmark results"}</h3>
    <p>{id ? "Perbandingan 24 keputusan sintetis menghasilkan 24/24 pada agen dasar dan 24/24 dengan skill. Tidak ada eksekusi alat dalam latihan ini. Uji routing mencatat 113/117 pilihan benar pada satu pengulangan. Pengulangan kedua belum selesai." : "A comparison of 24 synthetic decisions scored 24/24 for the base agent and 24/24 with skills. The exercise used no tools. Routing scored 113/117 on one repetition. The second repetition did not complete."}</p>
    <a className="skill-reference" href={repo + "/tree/main/evals/skill-routing"}>{id ? "Lihat data dan runner evaluasi" : "View evaluation data and runner"}</a>
    <h3 className="skill-subheading">{id ? "Unduh dan pasang" : "Download and install"}</h3>
    <p>{id ? "Unduh arsip repositori, lalu salin folder skill beserta referensinya ke direktori platform Anda." : "Download the repository archive, then copy the skill folder and its references into your platform directory."}</p>
    <div className="skill-tiers">{["hermes", "claude", "codex", "gemini", "copilot", "opencode"].map(platform =>
      <article key={platform}><strong>{platform}</strong>
        <a href={`/skill-downloads/18.0.0/platform-${platform}.zip`} download>{id ? "Unduh paket" : "Download bundle"}</a>
      </article>)}</div>
    <a className="skill-reference" href={repo + "/archive/refs/heads/main.zip"}>{id ? "Unduh arsip katalog" : "Download catalog archive"}</a>
    <a className="skill-reference" href={repo + "/blob/main/adapters/PLATFORMS.md"}>{id ? "Panduan pemasangan per platform dan pembuatan paket" : "Platform installation and packaging guide"}</a>
  </>;
}
