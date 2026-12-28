"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import benchmark from "@/lib/skill-benchmark.json";
import { ToolBenchmarkPanel } from "./ToolBenchmarkPanel";
import { RecoverySimulator } from "./RecoverySimulator";
import { SemanticGrading } from "./SemanticGrading";
import { CatalogAuditEvidence } from "./CatalogAuditEvidence";
import { RoutingAndMcpEvidence } from "./RoutingAndMcpEvidence";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const pair = (id: string, en: string) => ({ id, en });
const paths = [
  { title: pair("Riset berbasis bukti", "Evidence-based research"), skills: ["deep-research-council", "research-data-analysis", "academic-writing"] },
  { title: pair("Agen dan MCP", "Agents and MCP"), skills: ["ai-llm-engineering", "mcp-server-development", "agent-evaluation-observability"] },
  { title: pair("Komputer dan ponsel", "Computer and phone use"), skills: ["mcp-workspace", "codebase-memory", "software-testing"] },
  { title: pair("Keamanan aplikasi", "Application security"), skills: ["application-security", "skill-security-audit", "software-testing"] },
  { title: pair("Aplikasi dan aksesibilitas", "Apps and accessibility"), skills: ["ios-development", "android-compose", "accessibility-engineering", "software-testing"] },
  { title: pair("Data dan laporan", "Data and reporting"), skills: ["database-and-storage", "document-intelligence", "business-intelligence"] },
];
const examples = [
  { title: pair("Draf setelah interupsi", "Draft after interruption"),
    question: pair("Hasil permintaan lama tiba setelah tujuan agen berubah. Apa langkah berikutnya?", "An old request finishes after the agent goal changes. What happens next?"),
    choices: [pair("Timpa hasil aktif", "Overwrite the active result"), pair("Periksa revisi dan tolak hasil lama", "Check the revision and reject the stale result")], correct: 1,
    reason: pair("Hasil harus cocok dengan tujuan aktif.", "The result must match the active goal.") },
  { title: pair("Bukti OCR", "OCR evidence"),
    question: pair("Angka pada faktur buram. Apa yang sebaiknya dilakukan?", "A digit on an invoice is blurred. What should you do?"),
    choices: [pair("Tandai untuk tinjauan dengan lokasi halaman", "Flag it for review with the page location"), pair("Tebak angka dari subtotal", "Guess from the subtotal")], correct: 0,
    reason: pair("Lokasi sumber membantu pemeriksa menyelesaikan ketidakpastian.", "The source location lets a reviewer resolve uncertainty.") },
  { title: pair("Pindah aplikasi", "Cross-app transfer"),
    question: pair("Ponsel berpindah akun setelah draf disalin. Sebelum menempel, apa yang diperiksa?", "The phone changes accounts after copying a draft. What should you check before pasting?"),
    choices: [pair("Akun dan tujuan aktif", "The active account and destination"), pair("Koordinat tombol sebelumnya", "The previous button coordinates")], correct: 0,
    reason: pair("Perubahan akun membatalkan target lama. Periksa tujuan dan tanda terima setelah tindakan.", "An account change invalidates the old target. Verify the destination and receipt after acting.") },
  { title: pair("Izin MCP", "MCP authorization"),
    question: pair("Token ditujukan untuk server lain. Bagaimana server menangani permintaan?", "A token was issued for another server. How should the server handle the request?"),
    choices: [pair("Teruskan token ke layanan berikutnya", "Forward the token to the next service"), pair("Tolak token dengan audience yang salah", "Reject the token with the wrong audience")], correct: 1,
    reason: pair("Periksa audience dan resource pada batas otorisasi.", "Check audience and resource at the authorization boundary.") },
  { title: pair("Sumber riset", "Research sources"),
    question: pair("Dua artikel mengutip laporan yang sama. Berapa asal bukti independen yang diketahui?", "Two articles cite the same report. How many independent evidence origins are known?"),
    choices: [pair("Dua", "Two"), pair("Satu", "One")], correct: 1,
    reason: pair("Telusuri asal data sebelum menghitung dukungan independen.", "Trace the data origin before counting independent support.") },
  { title: pair("Tes retry", "Retry testing"),
    question: pair("Respons write hilang setelah pengiriman. Apa yang perlu diuji sebelum retry?", "A write response is lost after submission. What should be checked before retrying?"),
    choices: [pair("Tanda terima dan ID operasi", "The receipt and operation ID"), pair("Hanya durasi permintaan", "Only request duration")], correct: 0,
    reason: pair("Periksa efek yang sudah terjadi agar pengiriman tidak ganda.", "Check the existing effect to prevent duplicate submission.") },
];

export function SkillLearningHub({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [selected, setSelected] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [solved, setSolved] = useState<number[]>([]);
  const example = examples[selected];
  function choose(index: number) {
    setAnswer(index);
    if (index === example.correct) setSolved(previous => previous.includes(selected) ? previous : [...previous, selected]);
  }
  return <>
    <h2>{id ? "Jalur belajar dan kombinasi skill" : "Learning paths and skill combinations"}</h2>
    <p>{id ? "Pilih jalur untuk mempelajari urutan skill dalam satu proyek." : "Choose a path to explore a sequence of skills for one project."}</p>
    <div className="skill-tiers">{paths.map(path => <article key={path.title.en}>
      <strong>{path.title[lang]}</strong>
      <ol>{path.skills.map(skill => <li key={skill}><Link href={localePath("/skills/" + skill, lang)}>{skill}</Link></li>)}</ol>
    </article>)}</div>
    <h3 className="skill-subheading">{id ? "Simulasi keputusan" : "Decision simulation"}</h3>
    <p>{id ? "Latihan pilihan tetap berjalan di halaman tanpa model AI." : "These fixed-choice exercises run in the page without an AI model."}</p>
    <p>{id ? "Latihan selesai" : "Exercises completed"} {solved.length}/{examples.length}</p>
    <label>{id ? "Pilih latihan" : "Choose an exercise"}{" "}
      <select value={selected} onChange={event => { setSelected(Number(event.target.value)); setAnswer(null); }}>
        {examples.map((item, index) => <option key={item.title.en} value={index}>{item.title[lang]}</option>)}
      </select>
    </label>
    <p>{example.question[lang]}</p>
    <div className="skill-feature-list">{example.choices.map((choice, index) =>
      <button className="skill-reference" key={index} type="button" aria-pressed={answer === index} onClick={() => choose(index)}>{choice[lang]}</button>)}</div>
    {answer !== null && <p role="status">{answer === example.correct ? (id ? "Tepat. " : "Correct. ") + example.reason[lang] : (id ? "Coba lagi." : "Try again.")}</p>}
    <h3 className="skill-subheading">{id ? "Evaluasi tugas kode berpasangan" : "Paired coding task evaluation"}</h3>
    <p>{id ? "Enam tugas sintetis menghasilkan kode Python yang dijalankan dan diuji secara lokal. Model mengirim kode sebagai respons dan tidak mengedit berkas secara langsung." : "Six synthetic tasks generated Python code that was executed and tested locally. The model returned code in its response and did not edit files directly."}</p>
    <div className="skill-tiers">{(["base", "skill"] as const).map(mode => {
      const result = benchmark[mode];
      return <article key={mode}>
        <strong>{mode === "base" ? (id ? "Tanpa skill" : "Without skill") : (id ? "Dengan skill" : "With skill")}</strong>
        <p>{result.passed}/{result.attempts} {id ? "lulus" : "passed"}</p>
        <p>p50 {result.seconds_p50}s · p95 {result.seconds_p95}s</p>
        <p>{id ? "Tidak lengkap" : "Incomplete"} {result.incomplete} · {id ? "Tanda kebijakan" : "Policy flags"} {result.policy_flags}</p>
      </article>;
    })}</div>
    <p>{id ? "Token per tugas lulus" : "Tokens per passed task"} · {id ? "Tanpa skill" : "Without skill"} {Math.round(benchmark.base.tokens_per_success).toLocaleString(id ? "id-ID" : "en-US")} · {id ? "Dengan skill" : "With skill"} {Math.round(benchmark.skill.tokens_per_success).toLocaleString(id ? "id-ID" : "en-US")}</p>
    <p>{id ? "Dua run memakai enam tugas yang sama. Angka di atas berasal dari run kedua. Pemeriksaan kebijakan terbatas dan biaya uang belum tersedia. Hasil ini belum membuktikan manfaat umum skill." : "Two runs used the same six tasks. Figures above are from the second run. Policy checks are limited and monetary cost is unavailable. These results do not establish a general benefit from skills."}</p>
    <a className="skill-reference" href={repo + "/tree/main/evals/real-task-benchmark"}>{id ? "Lihat hasil dan cara menjalankan evaluasi" : "View results and evaluation instructions"}</a>
    <a className="skill-reference" href={repo + "/blob/main/training/agent-capabilities/field-labs-v18.1.md"}>{id ? "Buka lab pendalaman" : "Open field labs"}</a>
    <RecoverySimulator lang={lang} />
    <ToolBenchmarkPanel lang={lang} />
    <RoutingAndMcpEvidence lang={lang} />
    <SemanticGrading lang={lang} />
    <CatalogAuditEvidence lang={lang} />
    <h3 className="skill-subheading">{id ? "Unduh dan pasang" : "Download and install"}</h3>
    <p>{id ? "Unduh paket platform, lalu ikuti panduan pemasangan sesuai host Anda." : "Download a platform bundle, then follow the installation guide for your host."}</p>
    <div className="skill-tiers">{["hermes", "claude", "codex", "gemini", "copilot", "opencode"].map(platform =>
      <article key={platform}><strong>{platform}</strong>
        <a href={"/skill-downloads/18.4.0/platform-" + platform + ".zip"} download>{id ? "Unduh paket" : "Download bundle"}</a>
      </article>)}</div>
    <a className="skill-reference" href={repo + "/blob/main/adapters/PLATFORMS.md"}>{id ? "Panduan pemasangan per platform" : "Platform installation guide"}</a>
  </>;
}
