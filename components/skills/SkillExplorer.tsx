"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, BookOpenCheck, CheckCheck, Layers, MessageSquareText, CirclePlay, FileText, Sheet } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import evidence from "@/lib/skill-evidence.json";
import codeSamples from "./tested-code.json";
import baselines from "./baseline-examples.json";
import examples from "./recorded-examples.json";
import { catalog, type SkillId } from "./catalog";
import { SkillIcon } from "./SkillIcon";
import { SkillExample } from "./SkillExamples";
import { Toolkit } from "./SkillToolkit";
import { RoutingScore } from "./SkillEvidence";
import { SaveText } from "./SkillShelf";
import { Practice } from "./SkillPractice";
import { SkillVideo } from "./SkillVideo";
import { SkillSelect } from "./SkillSelect";
import { projects } from "./skill-projects";

const source = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/";
const nameOf = (key: SkillId) => catalog.find(item => item.id === key)!.name;
type Selection = { preferred: number; setPreferred: (project: number) => void; lang: Lang; skill: SkillId; onSelect: (skill: SkillId) => void };

function RecordedAnswer({ lang, skill }: Pick<Selection, "lang" | "skill">) {
  const id = lang === "id";
  const [original, setOriginal] = useState(false);
  const data = examples[skill];
  const record = evidence[skill];
  const baseline = baselines[skill];
  const language = original ? "en" : lang;
  const [task, action, check] = data[language];
  const answers = [
    { title: id ? "Tanpa skill" : "Without skill", line: baseline.line, grade: baseline.outcome, text: baseline[language] },
    { title: id ? "Dengan skill" : "With skill", line: data.line, grade: record.outcome, text: [action, check] },
  ];
  const grades: Record<string, string> = id
    ? { pass: "Lulus penuh", partial: "Sebagian", fail: "Belum lulus" }
    : { pass: "Full pass", partial: "Partial pass", fail: "Failed" };
  return <div className="recorded-example">
    <div className="case-intro">
      <div className="case-byline"><SkillIcon id={skill} /><strong>{nameOf(skill)}</strong></div>
      <h3 lang={language}>{task}</h3>
      <span className="case-note">{id ? "Kasus simulasi" : "Simulated case"} · {record.case}</span>
      {id && <button className="case-language" type="button" aria-pressed={original} onClick={() => setOriginal(!original)}>
        {original ? "Baca terjemahan Indonesia" : "Baca teks asli (EN)"}</button>}
    </div>
    <div className="case-downloads">
      <a download href={"/skill-examples/" + lang + "/" + skill + ".pdf"}><FileText size={18} />{id ? "Laporan kasus" : "Case report"} · PDF</a>
      <a download href={"/skill-examples/" + lang + "/depup-skills.xlsx"}><Sheet size={18} />{id ? "37 kasus & kalkulator" : "37 cases & calculator"} · XLSX</a>
    </div>
    {answers.map(({ title, grade, text, line }) => <section key={line} className="case-answer">
      <header><h4>{title}</h4><span>{grades[grade]}</span></header>
      <div><MessageSquareText size={19} aria-hidden /><strong>{id ? "Tindakan" : "Action"}</strong>
        <p lang={language}>{text[0]}</p></div>
      <div><CheckCheck size={19} aria-hidden /><strong>{id ? "Cara mengecek" : "How to check"}</strong>
        <p lang={language}>{text[1]}</p></div>
      <a className="skill-inline case-source" target="_blank" rel="noopener noreferrer"
        href={source + "catalog-audit/runs/artifacts-v18.3.0-02/results.jsonl#L" + line}>
        {id ? "Jawaban asli" : "Recorded answer"} <span className="sr-only">{title}</span> <ArrowUpRight size={15} />
      </a>
    </section>)}
    <div className="case-record">
      <p>{id ? "Dari 37 kasus, nilai dengan skill lebih tinggi pada 5 kasus, sama pada 27, dan lebih rendah pada 5." :
        "Across 37 cases, scores with a skill were higher in 5, unchanged in 27 and lower in 5."}</p>
      <details><summary>{id ? "Cara membaca perbandingan" : "How to read the comparison"}</summary>
        <p>{id ? "Setiap skill diuji pada satu skenario buatan. Model yang menulis kedua jawaban pada v18.3 juga menilainya dengan kriteria v18.4. Uji ini tidak menjalankan aplikasi dan belum dinilai secara independen. Nilainya hanya berlaku untuk kasus tersebut." :
          "Each skill had one synthetic scenario. The model that wrote both answers in v18.3 graded them against the v18.4 criteria. No apps were run in this test. There was no independent review. Scores apply only to these cases."}</p>
        <a className="skill-inline" href={source + "semantic-grading/runs/v18.4.0-merged/report.json"} target="_blank" rel="noopener noreferrer">
          {id ? "Buka laporan penilaian" : "View scoring report"} <ArrowUpRight size={15} />
        </a>
      </details>
    </div>
  </div>;
}

function ProjectPlan({ lang, skill, onSelect, preferred, setPreferred }: Selection) {
  const id = lang === "id";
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
    <div className="project-next">
      <a href="#playground" className="skill-inline">{id?"Latihan tahap ini":"Practice this step"} →</a>
      <a href="#toolkit" className="skill-inline">{id?"Periksa hasil tahap ini":"Check this result"} →</a>
      {project.steps.at(-1)?.[0]!==skill && <button type="button" className="skill-inline" onClick={()=>{
        const next=project.steps.findIndex(([key])=>key===skill)+1;
        setPreferred(index);
        onSelect(project.steps[next][0]);
      }}>{id?"Tahap berikutnya":"Next step"} →</button>}
    </div>
    <details key={index}><summary>{id ? "Lihat dan salin prompt untuk tiga tahap" : "View and copy the three-step prompt"}</summary>
      <SkillExample title={project[lang]} prompt={plan} lang={lang} />
      <SaveText lang={lang} text={plan} project={index} skill={skill} />
    </details>
  </div>;
}

type View = "toolkit" | "playground" | "video" | "preview" | "projects";

export function SkillExplorer(props: Selection & { onUse: () => void; useGoal: (goal: string) => void; pro: boolean }) {
  const id = props.lang === "id";
  const [view, setView] = useState<View>("playground");
  function switchView(next: View) {
    setView(next);
    window.history.replaceState(window.history.state, "", "#" + next);
  }
  useEffect(() => {
    function followLink() {
      const hash = location.hash.slice(1);
      if (hash === "toolkit" || hash === "playground" || hash === "projects" || hash === "preview" || hash === "video") setView(hash);
      if (hash === "start") setView("playground");
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  return <section className="skill-explorer skill-width" id="preview" aria-label={id ? "Coba skill" : "Explore the skill"}>
    <div id="playground" />
    <div id="toolkit" />
    <div className="explorer-bar" id="projects">
      <div role="group" id="video" aria-label={id ? "Pilih tampilan" : "Choose a view"}>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "playground"} onClick={() => switchView("playground")}>
          <CheckCheck size={18} aria-hidden />{id ? "Coba" : "Try it"}</button>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "video"} onClick={() => switchView("video")}>
          <CirclePlay size={18} aria-hidden />Video</button>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "toolkit"} onClick={() => switchView("toolkit")}>
          <FileText size={18} aria-hidden />{id ? "Template" : "Templates"}</button>
        <button type="button" aria-controls="explore-content" id="show-results" aria-pressed={view === "preview"} onClick={() => switchView("preview")}>
          <BookOpenCheck size={18} aria-hidden />{id ? "Hasil uji" : "Results"}</button>
        <button type="button" aria-controls="explore-content" aria-pressed={view === "projects"} onClick={() => switchView("projects")}>
          <Layers size={18} aria-hidden />{id ? "Proyek" : "Projects"}</button>
      </div>
      <a className="skill-inline" href="#installation">{id ? "Pasang dan coba" : "Set up and try"} <ArrowDown size={15} /></a>
    </div>
    <div id="explore-content">
      <div hidden={view !== "playground"}><Practice key={props.skill} {...props} /></div>
      {view === "video" && <>
        <SkillVideo lang={props.lang} skill={props.skill} />
        <div className="film-links">
          <button type="button" className="skill-inline" onClick={() => {
            switchView("preview");
            document.getElementById("show-results")?.focus({ preventScroll: true });
            document.getElementById("preview")?.scrollIntoView();
          }}>{id ? "Bandingkan jawaban dan unduh laporan" : "Compare answers and download report"} <FileText size={16} /></button>
          <a href="#demos" className="skill-inline">{id ? "Lihat rekaman layar" : "See screen recordings"} <ArrowDown size={15} /></a>
        </div>
      </>}
      <div hidden={view !== "toolkit"}><Toolkit key={props.skill} lang={props.lang} skill={props.skill} onUse={props.useGoal} /></div>
      <div hidden={view !== "preview"}>
        <RecordedAnswer lang={props.lang} skill={props.skill} />
        {codeSamples.some(entry=>entry.skill===props.skill) && <a className="skill-inline" href={"#python-"+props.skill}>
          {id ? "Lihat contoh kode Python dan pengujiannya" : "Inspect a Python sample and its tests"} <ArrowDown size={15}/>
        </a>}
        <RoutingScore lang={props.lang} skill={props.skill} />
      </div>
      {props.pro && view === "playground" && <RoutingScore lang={props.lang} skill={props.skill} />}
      <div hidden={view !== "projects"}><ProjectPlan {...props} /></div>
    </div>
  </section>;
}
