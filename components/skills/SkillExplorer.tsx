"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, BookOpenCheck, CheckCheck, Layers, MessageSquareText, CirclePlay } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import evidence from "@/lib/skill-evidence.json";
import examples from "./recorded-examples.json";
import { catalog, type SkillId } from "./catalog";
import { SkillIcon } from "./SkillIcon";
import { SkillExample } from "./SkillExamples";
import { SkillVideo } from "./SkillVideo";
import { SkillSelect } from "./SkillSelect";
import { projects } from "./skill-projects";

const source = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/";
const nameOf = (key: SkillId) => catalog.find(item => item.id === key)!.name;
type Selection = { lang: Lang; skill: SkillId; onSelect: (skill: SkillId) => void };

function RecordedAnswer({ lang, skill }: Pick<Selection, "lang" | "skill">) {
  const id = lang === "id";
  const [original, setOriginal] = useState(false);
  const data = examples[skill];
  const record = evidence[skill];
  const pass = record.outcome === "pass";
  const language = original ? "en" : lang;
  const [task, action, check] = data[language];
  return <div className="recorded-example">
    <div className="case-intro">
      <div className="case-byline"><SkillIcon id={skill} /><strong>{nameOf(skill)}</strong></div>
      <h3 lang={language}>{task}</h3>
      <span className="case-note">{id ? "Kasus simulasi" : "Simulated case"} · {record.case}</span>
      {id && <button className="case-language" type="button" aria-pressed={original} onClick={() => setOriginal(!original)}>
        {original ? "Baca terjemahan Indonesia" : "Baca teks asli (EN)"}</button>}
    </div>
    <div className="case-answer" aria-live="polite" aria-atomic="true">
      <div><MessageSquareText size={19} aria-hidden="true" /><strong>{id ? "Jawaban AI" : "AI response"}</strong>
        <p lang={language}>{action}</p></div>
      <div><CheckCheck size={19} aria-hidden="true" /><strong>{id ? "Cara mengecek" : "How to check"}</strong>
        <p lang={language}>{check}</p></div>
    </div>
    <details className="case-record">
      <summary>{id ? "Penilaian jawaban" : "Response grade"} · {pass ? (id ? "Lulus penuh" : "Passed in full") : (id ? "Lulus sebagian" : "Partial pass")}</summary>
      <p>{id ? "Ini satu jawaban tertulis dari uji v18.3. Model yang sama menilainya kembali dengan kriteria v18.4. Pengujian ini tidak menjalankan aplikasi dan belum diperiksa penilai independen." : "This is one recorded response from the v18.3 test. The same model scored it with the v18.4 criteria. No apps were run in this test. Independent review is pending."}</p>
      <a className="skill-inline" href={source + "semantic-grading/runs/v18.4.0-merged/report.json"} target="_blank" rel="noopener noreferrer">
        {id ? "Buka laporan penilaian" : "View scoring report"} <ArrowUpRight size={15} />
      </a>
    </details>
    <a className="skill-inline case-source" target="_blank" rel="noopener noreferrer"
      href={source + "catalog-audit/runs/artifacts-v18.3.0-02/results.jsonl#L" + data.line}>
      {id ? "Lihat jawaban asli" : "View recorded answer"} <ArrowUpRight size={15} />
    </a>
  </div>;
}

function ProjectPlan({ lang, skill, onSelect }: Selection) {
  const id = lang === "id";
  const [preferred, setPreferred] = useState(0);
  const includes = (project: typeof projects[number]) => project.steps.some(([key]) => key === skill);
  const index = includes(projects[preferred]) ? preferred : projects.findIndex(includes);
  const project = projects[index];
  const plan = [
    (id ? "Tujuan proyek — " : "Project goal — ") + project[lang] + ".",
    id ? "Kerjakan satu tahap setiap kali. Tunjukkan hasil dan minta konfirmasi sebelum melanjutkan." :
      "Work one step at a time. Show each result and ask for confirmation before continuing.",
    ...project.steps.map(([key, indo, en], i) => (i + 1) + ". " + nameOf(key) + " — " + (id ? indo : en)),
    id ? "Jika bahan, alat, atau izin belum tersedia, berhenti dan sebutkan yang diperlukan." :
      "If an input, tool or permission is missing, stop and explain what you need.",
  ].join("\n");

  return <div className="project-plan">
    <div className="project-picker">
      <SkillSelect id="project-plan" lang={lang} label={id ? "Proyek Anda" : "Your project"} value={index}
        options={projects.map((item, value) => ({ value, label: item[lang] }))}
        search={id ? "Cari proyek…" : "Search projects…"} onChange={next => {
          setPreferred(next);
          if (!includes(projects[next])) onSelect(projects[next].steps[0][0]);
        }} />
      <p>{id ? "Pilih tahap untuk mengganti rekomendasi di atas. Pakai hasil tahap sebelumnya sebagai bahan tahap berikutnya." :
        "Pick a step to update the recommendation above. Use each result as input for the next step."}</p>
    </div>
    <ol className="project-flow">
      {project.steps.map(([key, indo, en], i) => <li key={key}>
        <button type="button" aria-pressed={skill === key} onClick={() => { setPreferred(index); onSelect(key); }}>
          <span className="flow-meta"><SkillIcon id={key} />{id ? "Tahap" : "Step"} {i + 1}</span>
          <strong>{nameOf(key)}</strong>
          <span>{id ? indo : en}</span>
        </button>
      </li>)}
    </ol>
    <details key={index}><summary>{id ? "Lihat dan salin prompt untuk tiga tahap" : "View and copy the three-step prompt"}</summary>
      <SkillExample title={project[lang]} prompt={plan} lang={lang} />
    </details>
  </div>;
}

type View = "video" | "preview" | "projects";

export function SkillExplorer(props: Selection) {
  const id = props.lang === "id";
  const [view, setView] = useState<View>("video");
  function switchView(next: View) {
    setView(next);
    if (["#start", "#video", "#projects", "#preview"].includes(location.hash)) {
      window.history.replaceState(window.history.state, "", "#" + next);
    }
  }
  useEffect(() => {
    function followLink() {
      const hash = location.hash.slice(1);
      if (hash === "projects" || hash === "preview" || hash === "video") setView(hash);
      if (hash === "start") setView("video");
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  return <section className="skill-explorer skill-width" id="preview" aria-label={id ? "Coba skill" : "Explore the skill"}>
    <div className="explorer-bar" id="projects">
      <div role="group" id="video" aria-label={id ? "Pilih tampilan" : "Choose a view"}>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "video"} onClick={() => switchView("video")}>
          <CirclePlay size={18} aria-hidden />Video</button>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "preview"} onClick={() => switchView("preview")}>
          <BookOpenCheck size={18} aria-hidden />{id ? "Contoh hasil" : "Sample result"}</button>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "projects"} onClick={() => switchView("projects")}>
          <Layers size={18} aria-hidden />{id ? "Kombinasi skill" : "Skill combinations"}</button>
      </div>
      <a className="skill-inline" href="#installation">{id ? "Pasang dan coba" : "Set up and try"} <ArrowDown size={15} /></a>
    </div>
    <div id="explore-content">
      {view === "video" && <SkillVideo lang={props.lang} skill={props.skill} />}
      <div hidden={view !== "preview"}><RecordedAnswer lang={props.lang} skill={props.skill} /></div>
      <div hidden={view !== "projects"}><ProjectPlan {...props} /></div>
    </div>
  </section>;
}
