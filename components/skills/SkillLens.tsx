"use client";

import { ArrowRight, PlayCircle, ListFilter } from "lucide-react";
import { localePath } from "@/lib/i18n";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import foundation from "./foundation.json";
import practice from "./practice.json";
import { projects } from "./skill-projects";

type Props = { lang: Lang; skill: SkillId };
export function SkillLens({lang,skill,pro=false}:Props & {pro?:boolean}) {
  const id = lang==="id";
  const [level,setLevel]=useState(pro?2:0);
  const sample = scenarios[skill][lang];
  const [title,first,,second] = practice[skill][lang];
  const item = catalog.find(s=>s.id===skill)!;
  return <div className="skill-lens">
    <div role="group" aria-label={id?"Tingkat penjelasan":"Explanation level"}>
      {(id?["Ringkas","Praktis","Teknis"]:["Simple","Practical","Technical"]).map((label,i)=>
        <button type="button" key={label} aria-pressed={i===level} onClick={()=>setLevel(i)}>{label}</button>)}
    </div>
    <div aria-live="polite">
      {level===0?<p className="match-copy">{item.descriptions[lang]}</p>:
       level===1?<><p>{sample.task}</p><p><strong>{id?"Contoh hasil":"Example result"}</strong> · {sample.output}</p></>:
       <><p><strong>{id?"Masukan":"Inputs"}</strong> · {sample.inputs}</p>
        <p><strong>{id?"Uji":"Check"} · {title}</strong></p>
        <ol><li>{first}</li><li>{second}</li></ol>
        <p>{sample.boundary}</p></>}
      <details key={skill} className="proof-example">
        <summary>{id ? "Cara memeriksa hasil" : "How to verify the result"}</summary>
        <dl className="depth-example">
          <div><dt>{id ? "Mulai dari sini" : "Start here"}</dt><dd>{foundation.skills[skill].quick[lang]}</dd></div>
          <div><dt>{id ? "Uji lebih lanjut" : "Go deeper"}</dt><dd>{foundation.skills[skill].deep[lang]}</dd></div>
        </dl>
        <p><strong>{id ? "Contoh" : "Example"} · </strong><span>{foundation.skills[skill][lang]}</span></p>
      </details>
    </div>
  </div>;
}

export function RelatedProjects({lang,skill,choose}:Props & {choose:(index:number)=>void}) {
  const id=lang==="id";
  const related=projects.map((project,index)=>({project,index})).filter(({project})=>project.steps.some(([k])=>k===skill));
  return <div className="related-projects">
    <h3>{id?"Gabungkan dengan skill lain":"Combine with other skills"}</h3>
    {related.map(({project,index})=><a key={index} href="#projects" onClick={()=>choose(index)}>
      <strong>{project[lang]} →</strong>
      <span>{project.steps.map(([k])=>catalog.find(s=>s.id===k)?.name).join(" → ")}</span>
    </a>)}
  </div>;
}
// On phones keep the next action reachable while reading long exercises.
export function SkillDock({lang,skill,detail=false,onPrompt}:Props & {detail?:boolean;onPrompt?:()=>void}) {
  const id=lang==="id";
  const [area,setArea]=useState("");
  useEffect(()=>{
    const media=window.matchMedia("(max-width: 700px)");
    let frame=0;
    const measure=()=>{
      frame=0;
      if (!media.matches || window.scrollY<300 || document.documentElement.scrollHeight-window.scrollY-window.innerHeight<120) {
        setArea("");
        return;
      }
      const ids=detail?["video","prompt","steps","install"]:["start","preview","catalog","learn","builder","installation","workspace","quality"];
      const current=ids.filter(key=>{
        const node=document.getElementById(key);
        return node && node.getClientRects().length && node.getBoundingClientRect().top<window.innerHeight*.42;
      }).at(-1);
      setArea(current ?? "");
    };
    function track(){ if(!frame) frame=requestAnimationFrame(measure); }
    measure();
    window.addEventListener("scroll",track,{passive:true});
    window.addEventListener("resize",track);
    document.addEventListener("toggle",track,true);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",track);
      window.removeEventListener("resize",track);
      document.removeEventListener("toggle",track,true);
    };
  },[detail]);
  if(!area) return null;
  const hub=detail?localePath("/skills",lang)+"?skill="+skill:"";
  const catalogArea=area==="catalog";
  const builder=area==="builder"||area==="prompt";
  return <nav className="skill-dock" aria-label={id?"Aksi cepat":"Quick actions"}>
    <a href={hub+(catalogArea?"#start":"#catalog")}><ListFilter size={16}/>{catalogArea?(id?"Pilih":"Choose"):(id?"Katalog":"Catalog")}</a>
    <a href={hub+(catalogArea?"#films":area==="preview"?"#toolkit":"#playground")}>
      <PlayCircle size={16}/>{catalogArea?"Video":area==="preview"?(id?"Templat":"Templates"):(id?"Coba":"Try it")}
    </a>
    <a href={builder?hub+"#installation":detail?"#prompt":"#builder"} onClick={builder?undefined:onPrompt}>
      <ArrowRight size={16}/>{builder?(id?"Pasang":"Setup"):"Prompt"}
    </a>
  </nav>;
}
