"use client";

import foundation from "./foundation.json";
import { useState } from "react";
import { CheckCircle, Download, ArrowRight, Star } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import goals from "./template-goals.json";
import practice from "./practice.json";
import tests from "./recorded-examples.json";
import { SkillSelect } from "./SkillSelect";
import { SkillExample } from "./SkillExamples";
import { SaveText } from "./SkillShelf";
import { Terms } from "./SkillJourney";

type Props = { lang: Lang; skill: SkillId };
export function Feedback({lang,skill}:Props){
  const id=lang==="id";
  const [rating,setRating]=useState(0);
  const [problem,setProblem]=useState("");
  const [comment,setComment]=useState("");
  const issues=id?["Pilih jenis masukan","Panduan kurang jelas","Contoh kurang sesuai","Video atau tautan bermasalah","Masalah aksesibilitas","Saran lain"]:
    ["Choose a topic","Instructions unclear","Example does not fit","Broken link or video","Accessibility issue","Other feedback"];
  const body=[skill,"v" + foundation.version,rating ? rating+"/5" : "",problem,comment.trim()].filter(Boolean).join("\n");
  const issue="https://github.com/MeledakCik/depup-studio/issues/new?"+new URLSearchParams({title:"[AI Skills] "+skill,body}).toString();
  return <details className="skill-feedback">
    <summary>{id?"Seberapa membantu skill ini?":"How helpful was this skill?"}</summary>
    <div role="group" aria-label={id?"Nilai manfaat":"Rate usefulness"}>{[1,2,3,4,5].map(n=>
      <button type="button" key={n} aria-pressed={n===rating} aria-label={n+"/5"} onClick={()=>setRating(n===rating?0:n)}>
        <Star size={21} fill={n<=rating?"currentColor":"none"}/></button>)}</div>
    <SkillSelect lang={lang} value={problem} label={id?"Topik":"Topic"} options={issues.map((label,index)=>({label,value:index?label:""}))} onChange={setProblem}/>
    <label>{id?"Catatan opsional":"Optional comment"}
      <textarea rows={3} maxLength={450} value={comment} onChange={e=>setComment(e.target.value)}/>
    </label>
    <p>{id?"Masukan bersifat sukarela. GitHub akan menerima isi draf saat tautan dibuka. Laporan yang Anda terbitkan bersifat publik. Jangan sertakan data pribadi.":"Feedback is optional. Opening GitHub shares the draft text with GitHub. Published reports are public. Leave out personal details."}</p>
    {(rating>0||problem||comment.trim())&&<div className="film-links">
      <a className="skill-inline" download={skill+"-feedback.txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(body)}>{id?"Unduh masukan":"Download feedback"}</a>
      <a className="skill-inline" rel="noreferrer" target="_blank" href={issue}>{id?"Buka draf di GitHub":"Open draft on GitHub"} ↗</a>
    </div>}
  </details>;
}

export function Toolkit({lang,skill,onUse}:{onUse:(goal:string)=>void}&Props) {
  const id=lang==="id";
  const [after,setAfter]=useState(false);
  const [template,setTemplate]=useState(0);
  const [checked,setChecked]=useState<number[]>([]);
  const current=scenarios[skill][lang];
  const [topic,one,first,two,second]=practice[skill][lang];
  const name=catalog.find(item=>item.id===skill)!.name;
  const options=[
    [id?"Tugas latihan":"Practice task",current.task],
    [id?"Rencana kerja":"Work plan",current.task+" "+(id?"Buat tahapan kerja, bahan, dan hasil tiap tahap.":"List steps, inputs and expected results for each step.")],
    [id?"Periksa masalah":"Diagnose a problem",current.task+" "+first+" "+(id?"Jelaskan penyebab yang mungkin dan satu uji untuk membedakannya.":"Suggest possible causes and a test to tell them apart.")],
    [id?"Uji jawaban":"Check a response",tests[skill][lang][0]+" "+(id?"Usulkan tindakan dan cara untuk memverifikasinya.":"Suggest an action and how to verify it.")],
    [id?"Serah terima":"Handoff",current.task+" "+(id?"Catat keputusan, bukti, dan pekerjaan yang tertunda.":"Record decisions, evidence and outstanding work.")],
  ];
  const prompt=[(id?"Gunakan skill ":"Use the skill ")+name+" ("+skill+").",options[template][1],
    template===3?(id?"Ini kasus simulasi. Jangan mengubah data.":"This is a simulated case. Do not change data."):
      (id?"Bahan yang perlu diperiksa — ":"Inputs to check — ")+current.inputs+".",
    template===3?"":one+". "+two+".",
    id?"Pisahkan fakta dari asumsi dan sebutkan informasi yang belum tersedia.":"Separate facts from assumptions and identify missing information."
  ].filter(Boolean).join("\n");
  const checks=[one,two,id?"Saya sudah mengecek sumber atau hasil di aplikasi saya.":"I have verified the source or result in my application."];
  return <div className="result-kit">
    <div className="case-byline"><strong>{name}</strong><span className="proof-tag">{id?"Contoh latihan":"Practice example"}</span></div>
    <h3>{current.task}</h3>
    <div className="edition-picker" role="group" aria-label={topic}>
      {[false,true].map(value=><button type="button" key={String(value)} aria-pressed={after===value} onClick={()=>setAfter(value)}>
        {value?(id?"Sesudah":"After"):(id?"Sebelum":"Before")}</button>)}
    </div>
    <div className="compare-sample" aria-live="polite"><strong>{topic}</strong><p>{after?current.output:first+" "+second}</p></div>
    <div className="result-columns">
      <div>
        <SkillSelect id="template-choice" lang={lang} label={id?"Pilih template":"Choose a template"} value={template}
          options={options.map(([label],value)=>({label,value}))} onChange={setTemplate}/>
        {template===1 && <p className="related-use">{id?"Contoh penerapan lain — ":"Related use case — "}{goals[skill][lang]}</p>}
        <SkillExample key={template} lang={lang} title={options[template][0]} prompt={prompt}/>
        <SaveText lang={lang} skill={skill} text={prompt}/>
        <a href="#builder" className="skill-inline" onClick={()=>onUse(options[template][1])}>{id?"Sesuaikan tujuan":"Customize goal"} <ArrowRight size={15}/></a>
        <Terms lang={lang} terms={["Prompt","Token"]}/>
      </div>
      <div className="self-check">
        <h4>{id?"Periksa hasil latihan":"Check the practice result"}</h4>
        <p>{id?"Tandai setelah memeriksa sendiri jawaban di aplikasi Anda.":"Check each item after reviewing your answer in your app."}</p>
        {checks.map((check,index)=><label key={check}><input type="checkbox" checked={checked.includes(index)} onChange={e=>setChecked(e.target.checked?[...checked,index]:checked.filter(n=>n!==index))}/>{check}</label>)}
        <p role="status"><CheckCircle size={17}/> {checked.length}/3 · {checked.length===3?(id?"Pemeriksaan mandiri selesai":"Self-review complete"):(id?"Masih perlu ditinjau":"Review pending")}</p>
        <a className="skill-inline" download href={"/skill-examples/"+lang+"/"+skill+".html"}><Download size={16}/>{id?"Lembar latihan dan hasil uji":"Worksheet and test report"} · HTML</a>
      </div>
    </div>
    <Feedback lang={lang} skill={skill}/>
  </div>;
}
