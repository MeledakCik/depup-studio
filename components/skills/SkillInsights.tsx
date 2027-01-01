"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { ModelGallery, Compatibility } from "./SkillEvidence";
import scores from "@/lib/skill-evidence.json";
import benchmark from "@/lib/skill-benchmark.json";
import { catalog, type SkillId } from "./catalog";
import { FieldResults } from "./FieldResults";
import { CountResults } from "./CountResults";
import { OverlapResults } from "./OverlapResults";
import { FoundationReview } from "./FoundationReview";
import foundation from "./foundation.json";
import history from "./skill-history.json";
import base from "./baseline-examples.json";
import { projects } from "./skill-projects";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const revision = "47aacee661914cdaf3c27e5255e862a7db9d1099";

export function HubFold({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function reveal() {
      const node = document.getElementById(location.hash.slice(1));
      if (!node || !ref.current?.contains(node)) return;
      for (let el: HTMLElement | null = node; el; el = el.parentElement) {
        if (el instanceof HTMLDetailsElement) el.open = true;
      }
      requestAnimationFrame(() => node.scrollIntoView({ behavior: "instant" }));
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return <details ref={ref} className="hub-fold" onToggle={event => {
    if (!event.currentTarget.open) {
      event.currentTarget.querySelectorAll("video").forEach(video => video.pause());
      if (event.currentTarget.contains(document.getElementById(location.hash.slice(1)))) {
        window.history.replaceState(window.history.state, "", location.pathname + location.search);
      }
    }
  }}>
    <summary className="skill-width"><span><strong>{title}</strong><small>{note}</small></span><ChevronDown size={21} aria-hidden /></summary>
    {children}
  </details>;
}

const ranks = ["fail", "partial", "pass"];
const changes = catalog.map(({id}) => Math.sign(ranks.indexOf(scores[id].outcome) - ranks.indexOf(base[id].outcome)));
export function Quality({ lang }: { lang: Lang }) {
  const id = lang === "id";
  return <section className="skill-width skill-section quality-board" id="quality">
    <OverlapResults lang={lang} />
    <CountResults lang={lang} />
    <FieldResults lang={lang} />
    <FoundationReview lang={lang} />
    <span className="guide-eyebrow">{id ? "Evaluasi jawaban" : "Response evaluation"} · v18.4.0 · 28 {id ? "Desember" : "December"} 2026</span>
    <h2>{id ? "Seberapa sering nilai berubah?" : "How often did scores change?"}</h2>
    <p>{id ? "Satu kasus simulasi per skill, dengan dua jawaban untuk pertanyaan yang sama. Model yang menulis juga menilai. Belum ada penilaian independen." :
      "One synthetic case per skill, with two responses to the same question. The same model wrote and graded them. No independent review yet."}</p>
    <div className="review-labels">
      <span className="proof-tag">{id ? "Simulasi" : "Simulation"}</span>
      <span className="proof-tag">{id ? "Dinilai model" : "Model-graded"}</span>
      <span>{id ? "Belum ditinjau manusia secara independen" : "Independent human review pending"}</span>
    </div>
    <div className="score-lines">{[1,0,-1].map((sign,i) => {
      const count = changes.filter(value => value === sign).length;
      return <div key={sign}><span>{(id ? ["Lebih tinggi","Setara","Lebih rendah"] : ["Higher","Unchanged","Lower"])[i]}</span>
        <i><i style={{ width: count/changes.length*100 + "%" }} /></i><b>{count}/{changes.length}</b></div>;
    })}</div>
    <a className="skill-inline" href="#preview">{id ? "Lihat pasangan jawaban" : "Inspect paired answers"} →</a>
    <details className="practice-method">
      <summary>{id ? "Bagaimana latihan di halaman ini diuji?" : "How was the practice interface tested?"}</summary>
      <p>{id ? "Untuk masing-masing dari 37 latihan, pengujian browser mencocokkan empat kondisi dengan hasil yang diharapkan. Kedua tindakan dicoba secara terpisah, bersama, dan saat belum dipilih. Pemeriksaan ini menguji antarmuka dalam dua bahasa. Nilai jawaban AI di atas dihitung terpisah." :
        "For each of the 37 exercises, a browser test checks both actions separately, together, and before selection. This checks interface behavior in two languages. AI response scores above come from a separate evaluation."}</p>
    </details>
    <ModelGallery lang={lang}/>
    <h3>{id ? "Uji kode terpisah" : "Separate coding test"}</h3>
    <p>{id ? "Enam tugas Python, pengujian kedua v18.1. Waktu dan token ini hanya berlaku untuk tugas tersebut." :
      "Six Python tasks in the second v18.1 run. Time and token figures apply to this set only."}</p>
    <table><thead><tr><th>{id ? "Metrik" : "Metric"}</th><th>{id ? "Tanpa skill" : "Without skill"}</th><th>{id ? "Dengan skill" : "With skill"}</th></tr></thead>
      <tbody>{[id ? "Lulus" : "Passed",id ? "Median waktu" : "Median time",id ? "Token per tugas lulus" : "Tokens per pass"].map((label,i) =>
        <tr key={label}><th scope="row">{label}</th>{[benchmark.base,benchmark.skill].map((result,j) =>
          <td key={j}>{[result.passed+"/"+result.attempts, result.seconds_p50.toLocaleString(lang) + (id ? " dtk" : " s"),Math.round(result.tokens_per_success).toLocaleString(lang)][i]}</td>)}</tr>)}</tbody>
    </table>
    <p>{id ? "Keduanya lulus semua tugas. Pada percobaan ini waktu median dengan skill sedikit lebih singkat dan penggunaan token lebih tinggi." : "Both passed every task. In this run the median was slightly faster with skills and token usage was higher."}</p>
    <div className="film-links">
      <a className="skill-inline" href={repo+"/blob/"+revision+"/evals/semantic-grading/runs/v18.4.0-merged/report.json"}>{id ? "Laporan penilaian" : "Scoring report"} ↗</a>
      <a className="skill-inline" href={repo+"/tree/"+revision+"/evals/real-task-benchmark/runs/v18.1.0-02"}>{id ? "Data tugas Python" : "Python run data"} ↗</a>
    </div>
  </section>;
}

export function SkillContext({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const id = lang === "id";
  const group = catalog.find(item => item.id === skill)!.group;
  const project = projects.find(item => item.steps.some(([key]) => key === skill));
  const hub = localePath("/skills", lang) + "?skill=" + skill;
  const levels = id ? ["Pemula","Menengah","Lanjutan"] : ["Beginner","Intermediate","Advanced"];
  const level = ["deep-research-council","natural-writing","academic-writing","document-intelligence","web-ui-design","business-intelligence"].includes(skill) ? 0 : group === "security" || skill === "mcp-server-development" ? 2 : 1;
  return <div className="skill-context">
    <div className="skill-context-title"><strong>{id ? "Persiapan" : "Getting ready"}</strong><span>{levels[level]}</span></div>
    <p>{id ? "Paket tersedia untuk Codex, Claude Code, Gemini CLI, GitHub Copilot, OpenCode dan Hermes Agent. Di ChatGPT, gunakan instruksi proyek." :
      "Packages are available for Codex, Claude Code, Gemini CLI, GitHub Copilot, OpenCode and Hermes Agent. For ChatGPT, use project instructions."}</p>
    <p>{id ? "Untuk latihan di sini cukup gunakan browser. Akses alat, berkas, dan perangkat bergantung pada aplikasi serta izin Anda." :
      "The practice runs in your browser. Access to tools, files and devices depends on your app and permissions."}</p>
    <div className="film-links">
      <a className="skill-inline" href={hub+"#playground"}>{id ? "Coba latihan" : "Try exercise"} →</a>
      <a className="skill-inline" href={hub+"#installation"}>{id ? "Pilih aplikasi" : "Choose an app"} →</a>
    </div>
    <Compatibility lang={lang} skill={skill}/>
    {project && <details><summary>{id ? "Skill pendamping" : "Related skills"}</summary>
      {project.steps.filter(([key]) => key !== skill).map(([key,indo,en]) => <p key={key}>
        <Link className="skill-inline" href={localePath("/skills/"+key, lang)}>{catalog.find(item => item.id === key)!.name} ↗</Link> · {id ? indo : en}</p>)}
    </details>}
    <details><summary>{id ? "Perubahan referensi skill" : "Skill reference history"}</summary>
      <a className="history-link" href={repo+"/commit/"+foundation.revision}>
        <time dateTime={foundation.date}>{foundation.date}</time>
        <span>{id ? "Kontrak tugas dan urutan skill" : "Task contracts and skill ordering"} · v{foundation.version}</span>
        <ArrowUpRight size={16} />
      </a>
      <a className="history-link" href={repo+"/commit/15118042eadf9304191a7f5565f9158f65c73969"}>
        <time dateTime="2026-12-30">2026-12-30</time>
        <span>{id ? "Panduan ringkas dan pemeriksaan mendalam" : "Quick guidance and in-depth checks"} · v18.6.0</span>
        <ArrowUpRight size={16} />
      </a>
      <a className="history-link" href={repo+"/commit/d3340bebd835ac46d5799cb3ffc0e9618542881d"} >
        <time dateTime="2026-12-30">2026-12-30</time>
        <span>{id ? "Tindakan, verifikasi dan skill terkait" : "Action, verification and related skills"} · v18.5.0</span>
        <ArrowUpRight size={16} />
      </a>
      {history[skill].map(([sha,date,indo,en]) => <a className="history-link" key={sha} href={repo+"/commit/"+sha}>
        <time dateTime={date}>{date}</time><span>{id ? indo : en} · {sha.slice(0,7)}</span><ArrowUpRight size={16} /></a>)}
      <a className="skill-inline" href={repo+"/commits/"+foundation.revision+"/skills/"+skill}>{id ? "Semua revisi" : "All revisions"} ↗</a>
    </details>
  </div>;
}
