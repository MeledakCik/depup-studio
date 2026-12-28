"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { catalog } from "./catalog";
import benchmark from "@/lib/skill-benchmark.json";
import { ToolBenchmarkPanel } from "./ToolBenchmarkPanel";
import { RecoverySimulator } from "./RecoverySimulator";
import { SemanticGrading } from "./SemanticGrading";
import { CatalogAuditEvidence } from "./CatalogAuditEvidence";
import { RoutingAndMcpEvidence } from "./RoutingAndMcpEvidence";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const pair = (id: string, en: string) => ({ id, en });
const paths = [
  { title: pair("Membangun aplikasi web", "Build a web app"), skills: ["product-discovery-and-specs", "project-scaffolding", "web-ui-design", "api-backend-architecture", "application-security", "software-testing", "release-engineering"] },
  { title: pair("Riset berbasis bukti", "Evidence-based research"), skills: ["deep-research-council", "research-data-analysis", "academic-writing"] },
  { title: pair("Agen dan MCP", "Agents and MCP"), skills: ["ai-llm-engineering", "mcp-server-development", "agent-evaluation-observability"] },
  { title: pair("Komputer dan ponsel", "Computer and phone use"), skills: ["mcp-workspace", "codebase-memory", "software-testing"] },
  { title: pair("Keamanan aplikasi", "Application security"), skills: ["application-security", "skill-security-audit", "software-testing"] },
  { title: pair("Aplikasi dan aksesibilitas", "Apps and accessibility"), skills: ["ios-development", "android-compose", "accessibility-engineering", "software-testing"] },
  { title: pair("Data dan laporan", "Data and reporting"), skills: ["database-and-storage", "document-intelligence", "business-intelligence"] },
];
const milestones: Record<string, ReturnType<typeof pair>> = {
  "product-discovery-and-specs": pair("Tim menyepakati satu masalah dan kriteria penerimaan.", "The team agrees on one problem and acceptance criteria."),
  "project-scaffolding": pair("Proyek dapat dijalankan dari instalasi bersih.", "The project runs from a clean install."),
  "web-ui-design": pair("Alur utama bisa diselesaikan di ponsel dan desktop.", "The primary flow works on phone and desktop."),
  "api-backend-architecture": pair("Contoh permintaan sukses dan gagal sesuai kontrak.", "Success and failure examples match the contract."),
  "application-security": pair("Risiko utama punya mitigasi dan penanggung jawab.", "Key risks have mitigations and owners."),
  "software-testing": pair("Skenario penting lulus dan kegagalan tersisa dicatat.", "Critical cases pass and outstanding failures are documented."),
  "release-engineering": pair("Paket rilis dan jalur pemulihan sudah diperiksa.", "The release package and rollback procedure are verified."),
  "deep-research-council": pair("Setiap klaim penting memiliki sumber yang dapat dibuka.", "Each key claim has a source you can open."),
  "research-data-analysis": pair("Angka utama bisa dihitung ulang dari data sumber.", "Key figures can be recomputed from source data."),
  "academic-writing": pair("Klaim, sitasi, dan keterbatasan sudah diperiksa.", "Claims, references and limitations are checked."),
  "ai-llm-engineering": pair("Tujuan dan batas alat telah diuji dengan satu contoh.", "The goal and tool boundaries have been tested on a sample."),
  "mcp-server-development": pair("Alat dapat menolak masukan yang tidak sesuai kontrak.", "Tools reject invalid inputs."),
  "agent-evaluation-observability": pair("Perbandingan memakai kasus dan izin yang sama.", "Comparisons use identical cases and permissions."),
  "mcp-workspace": pair("Tujuan tindakan dan tanda terima cocok.", "The action target and receipt match."),
  "codebase-memory": pair("Sesi baru dapat menemukan kembali keputusan dan sumbernya.", "A new session can retrieve decisions and sources."),
  "skill-security-audit": pair("Izin plugin sesuai kebutuhan yang didokumentasikan.", "Plugin permissions match documented needs."),
  "ios-development": pair("Draf dapat dipulihkan saat aplikasi dibuka lagi.", "The draft can be recovered on reopening."),
  "android-compose": pair("Rotasi layar tidak menghilangkan masukan.", "Screen rotation preserves input."),
  "accessibility-engineering": pair("Alur utama dapat diselesaikan dengan teknologi bantu.", "The main flow works with assistive technology."),
  "database-and-storage": pair("Skema memuat data contoh tanpa kehilangan kolom.", "The schema accepts a sample without field loss."),
  "document-intelligence": pair("Nilai yang diekstrak sesuai halaman sumber.", "Extracted values match source pages."),
  "business-intelligence": pair("KPI cocok dengan perhitungan dari sumbernya.", "KPIs reconcile with the original data."),
};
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
  const [project, setProject] = useState(0);
  const [selected, setSelected] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [solved, setSolved] = useState<number[]>([]);
  const example = examples[selected];
  function choose(index: number) {
    setAnswer(index);
    if (index === example.correct) setSolved(previous => previous.includes(selected) ? previous : [...previous, selected]);
  }
  return <>
    <details>
      <summary>{id ? "Jalur belajar berdasarkan tujuan" : "Learning paths by goal"}</summary>
      <label>{id ? "Pilih proyek" : "Choose a project"}
        <select value={project} onChange={event => setProject(+event.target.value)}>
          {paths.map((path, i) => <option key={i} value={i}>{path.title[lang]}</option>)}
        </select>
      </label>
      <ol className="skill-steps project-stages">
        {paths[project].skills.map(key => {
          const entry = catalog.find(item => item.id === key)!;
          return <li key={key}>
            <Link href={localePath("/skills/" + key, lang)}>{entry.name} ↗</Link>
            <p>{entry.descriptions[lang]}</p>
            <small>{id ? "Siap saat" : "Ready when"} · {milestones[key][lang]}</small>
          </li>;
        })}
      </ol>
    </details>
    <details>
      <summary>{id ? "Simulasi keputusan dan pemulihan" : "Decision and recovery exercises"}</summary>
      <h3 className="skill-subheading">{id ? "Simulasi keputusan" : "Decision simulation"}</h3>
      <p>{id ? "Pilih jawaban untuk melihat penjelasannya. Latihan ini berjalan di browser Anda." : "These fixed-choice exercises run in the page without an AI model."}</p>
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
      <RecoverySimulator lang={lang} />
    </details>
    <details>
      <summary>{id ? "Penilaian jawaban dan audit katalog" : "Answer grading and catalog audit"}</summary>
      <SemanticGrading lang={lang} />
      <CatalogAuditEvidence lang={lang} />
    </details>
    <details>
      <summary>{id ? "Hasil uji kode, alat, dan MCP" : "Code, tool and MCP test results"}</summary>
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
      <ToolBenchmarkPanel lang={lang} />
      <RoutingAndMcpEvidence lang={lang} />
    </details>
  </>;
}
