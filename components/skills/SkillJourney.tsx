"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowLeft, X, HelpCircle, BookOpen, Compass } from "lucide-react";
import { scenarios } from "@/lib/skill-scenarios";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import { SkillIcon } from "./SkillIcon";
import { skillOptions } from "./skill-options";

const goals: { id: string; en: string; skills: SkillId[] }[] = [
  { id:"Kuliah & riset", en:"Academic & research", skills:["academic-writing","deep-research-council","research-data-analysis","natural-writing"] },
  { id:"Web & aplikasi", en:"Web & apps", skills:["web-ui-design","software-testing","api-backend-architecture","debugging-and-observability","android-compose","ios-development","desktop-development","project-scaffolding","platform-migration","accessibility-engineering","product-discovery-and-specs"] },
  { id:"Data & dokumen", en:"Data & documents", skills:["document-intelligence","business-intelligence","research-data-analysis","database-and-storage","technical-docs-and-adr"] },
  { id:"Desain & konten", en:"Design & content", skills:["web-ui-design","ui-component-motion","natural-writing","ai-video-production","localization-engineering"] },
  { id:"Keamanan & operasi", en:"Security & operations", skills:["application-security","skill-security-audit","infrastructure-iac","incident-response-and-forensics","release-engineering","performance-and-cost-engineering"] },
  { id:"AI & otomasi", en:"AI & automation", skills:["mcp-workspace","mcp-server-development","ai-llm-engineering","agent-evaluation-observability","skill-development-and-evaluation","token-efficiency","hermes-agent","codebase-memory","usage-limit-recovery"] },
];

const glossary = {
  MCP:["Cara aplikasi AI berkomunikasi dengan alat dan sumber data yang diizinkan.","A way for AI apps to communicate with approved tools and data sources."],
  API:["Aturan yang digunakan dua aplikasi untuk meminta dan bertukar data.","A set of rules for applications to request and exchange data."],
  Token:["Potongan teks yang dibaca model. Satu kata bisa terdiri dari beberapa token.","A piece of text read by a model. A word can contain multiple tokens."],
  RAG:["Teknik mencari sumber yang relevan sebelum AI menyusun jawaban.","Retrieving relevant sources before AI writes its answer."],
  Prompt:["Instruksi yang Anda berikan kepada AI untuk satu tugas.","Instructions you give AI for one task."],
};
export function Terms({ lang, terms }: { lang: Lang; terms: (keyof typeof glossary)[] }) {
  const [word,setWord]=useState<keyof typeof glossary | null>(null);
  return <div className="inline-terms" onKeyDown={e=>{if(e.key==="Escape")setWord(null);}}>
    <HelpCircle size={15} aria-hidden />{terms.map(t=><button type="button" key={t} aria-expanded={t===word}
      onClick={()=>setWord(word===t?null:t)}>{t}</button>)}
    {word && <span role="status">{glossary[word][lang==="id"?0:1]}</span>}
  </div>;
}

type Choice = { lang: Lang; onSelect: (key:SkillId)=>void };
export function Finder({lang,onSelect}:Choice){
  const id=lang==="id";
  const dialog=useRef<HTMLDialogElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const [group,setGroup]=useState<number|null>(null);
  const [pick,setPick]=useState<SkillId|null>(null);
  const item=catalog.find(s=>s.id===pick);
  const options=skillOptions(lang,true);
  const step=item?3:group===null?1:2;
  const examples=group===null?[]:goals[group].skills;
  const text=item && scenarios[item.id][lang];
  function back(){ if(pick)setPick(null);else setGroup(null); }
  useEffect(()=>{if(dialog.current?.open) heading.current?.focus();},[step,pick]);
  return <>
    <button type="button" className="skill-btn primary" aria-haspopup="dialog" onClick={()=>{
      setGroup(null);setPick(null);dialog.current?.showModal();
    }}>{id?"Temukan skill saya":"Find my skill"} <ArrowRight size={17}/></button>
    <dialog className="skill-finder" ref={dialog} aria-labelledby="finder-title">
      <div className="finder-head">
        <span className="guide-eyebrow">{id?"Panduan pilihan":"Skill finder"} · {step}/3</span>
        <button type="button" aria-label={id?"Tutup":"Close"} onClick={()=>dialog.current?.close()}><X size={20}/></button>
      </div>
      <h2 id="finder-title" ref={heading} tabIndex={-1}>{step===1?(id?"Apa bidang tugas Anda?":"What are you working on?"):
        step===2?(id?"Hasil apa yang Anda butuhkan?":"What do you need to do?"):item?.name}</h2>
      {step<3 && <div className={"finder-options step-"+step}>
        {step===1?goals.map((goal,index)=><button key={goal.id} type="button" onClick={()=>setGroup(index)}>
          <SkillIcon id={goal.skills[0]}/>{goal[lang]}</button>):
          examples.map(key=><button key={key} type="button" onClick={()=>setPick(key)}><SkillIcon id={key}/>
            {options.find(o=>o.value===key)!.label}<ArrowRight size={16}/></button>)}
      </div>}
      {item && text && <div className="finder-result">
        <strong>{id?"Mengapa cocok?":"Why this skill?"}</strong>
        <p>{item.descriptions[lang]}</p>
        <strong>{id?"Siapkan":"What to bring"}</strong><p>{text.inputs}.</p>
        <strong>{id?"Kapan beralih?":"When to switch"}</strong><p>{text.boundary}</p>
        <div className="finder-alternatives">
          <strong>{id?"Tujuan lain di bidang ini":"Related tasks"}</strong>
          {examples.filter(key=>key!==pick).slice(0,2).map(key=><button type="button" key={key}
            onClick={()=>setPick(key)}>{options.find(o=>o.value===key)?.label}
            <span>{catalog.find(s=>s.id===key)?.name} →</span></button>)}
        </div>
      </div>}
      {step>1&&<div className="finder-foot">
        <button type="button" className="skill-inline" onClick={back}><ArrowLeft size={16} />{id?"Kembali":"Back"}</button>
        {item&&<a href="#playground" className="skill-btn primary" onClick={()=>{onSelect(item.id);dialog.current?.close();}}>{id?"Coba skill ini":"Try this skill"} <ArrowRight size={16}/></a>}
      </div>}
    </dialog>
  </>;
}

export function Orientation({lang, professional, change, onUse}: {lang:Lang;professional:boolean;change:(value:boolean)=>void;onUse:()=>void}){
  const id=lang==="id";
  const [part,setPart]=useState(-1);
  const opener=useRef<HTMLButtonElement>(null);
  const next=useRef<HTMLButtonElement>(null);
  function finish() {
    setPart(-1);
    opener.current?.focus({preventScroll:true});
  }
  const notes=[
    ["start",".skill-start","Pilih tugas atau profesi Anda. Rekomendasi akan berubah mengikuti pilihan.","Choose your task or role. The recommendation updates with your choice."],
    ["playground",".lab-stage","Pilih kedua tindakan untuk membuka hasil. Anda bisa membatalkan pilihan.","Select both actions to see the outcome. You can undo either choice."],
    ["builder","#builder form","Periksa tujuan, isi batasan dan buat prompt. Jangan sertakan data pribadi.","Check the goal, add constraints and build a prompt. Leave out personal details."],
    ["toolkit",".self-check","Cocokkan jawaban AI dengan setiap kriteria. Tandai yang sudah diperiksa.","Compare your AI reply to each criterion. Mark what you verified."],
  ];
  useEffect(()=>{
    if(part<0)return;
    const [hash,selector]=notes[part];
    location.hash=hash;
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape") finish();};
    window.addEventListener("keydown",escape);
    const element=document.querySelector(selector);
    const timer=setTimeout(()=>{
      next.current?.focus({preventScroll:true});
      element?.classList.add("tour-target");
      element?.scrollIntoView({block:"start",behavior:"instant"});
    },150);
    return ()=>{clearTimeout(timer);element?.classList.remove("tour-target");window.removeEventListener("keydown",escape);};
  },[part]);
  return <div className="journey-mode skill-width">
    <div role="group" aria-label={id?"Tingkat informasi":"Information level"}>
      {[false,true].map(value=><button key={String(value)} type="button" aria-pressed={value===professional} onClick={()=>change(value)}>
        {value?(id?"Profesional":"Professional"):(id?"Pemula":"Beginner")}</button>)}
    </div>
    <button className="skill-inline" type="button" ref={opener} onClick={()=>setPart(0)}><Compass size={16}/>{id?"Tur singkat":"Quick tour"}</button>
    {part>=0&&<aside className="skill-tour" aria-label={id?"Tur":"Tour"}>
      <div><span className="guide-eyebrow">{part+1}/4</span><p aria-live="polite">{notes[part][id?2:3]}</p></div>
      <div>
        <button type="button" aria-label={id?"Keluar tur":"Exit tour"} onClick={finish}><X size={18}/></button>
        {part>0&&<button type="button" aria-label={id?"Kembali":"Back"} onClick={()=>setPart(part-1)}><ArrowLeft size={18}/></button>}
        <button type="button" className="skill-btn primary" ref={next} onClick={()=>{if(part===1)onUse();if(part===3)finish();else setPart(part+1);}}>
          {part===3?(id?"Selesai":"Finish"):(id?"Lanjut":"Next")}</button>
      </div>
    </aside>}
  </div>;
}

export function ProfileNote({lang,pro,children}:{lang:Lang;pro:boolean;children:ReactNode}){
  return <div className="profile-note skill-width">
    {pro?<><span>{lang==="id"?"Prompt mendalam sebagai pilihan awal.":"In-depth prompts by default."}</span>{children}<a href="#python-gallery">{lang==="id"?"Proyek Python":"Python projects"} →</a><a href="#quality">{lang==="id"?"Metode dan evaluasi":"Evaluation methods"} →</a></>:
      <><BookOpen size={17}/>{lang==="id"?"Latihan memakai data contoh. Anda bisa mulai tanpa akun, instalasi, atau biaya.":"Practice with sample data. No account, installation or payment required."}</>}
  </div>;
}
