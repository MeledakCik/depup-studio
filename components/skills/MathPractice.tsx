"use client";

import { useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const examples = [
  { title: ["Batas", "Limits"], values: [98, 100, 76, 120, 100, 130, 55],
    goal: ["Kelompokkan durasi (ms) di bawah, tepat pada, dan di atas 100.", "Count durations (ms) below, at and above 100."],
    labels: [["Di bawah", "Tepat 100", "Di atas"], ["Below", "Exactly 100", "Above"]],
    solve: (x: number[]) => [x.filter(n=>n<100).length, x.filter(n=>n===100).length, x.filter(n=>n>100).length],
    tip: ["Tandai nilai yang tepat 100 lebih dulu. Jumlah ketiga kelompok harus tujuh.", "Mark exact matches first. The three counts should add up to seven."] },
  { title: ["Bulatkan", "Rounding"], values: [8, 13, 4],
    goal: ["Satu kotak memuat tujuh barang. Berapa kotak jika tiap kiriman dipisah atau digabung?", "Each box holds seven items. Compare separate shipments with a single shipment."],
    labels: [["Total barang", "Kotak terpisah", "Kotak gabungan"], ["Items", "Separate boxes", "Pooled boxes"]],
    solve: (x: number[]) => [x.reduce((a,b)=>a+b), x.reduce((a,b)=>a+Math.ceil(b/7),0), Math.ceil(x.reduce((a,b)=>a+b)/7)],
    tip: ["Bulatkan ke atas untuk setiap kiriman terpisah. Untuk gabungan, jumlahkan dulu.", "Round each separate shipment up. Add before rounding for one pooled shipment."] },
  { title: ["Kode unik", "Unique codes"], values: [5, 3, 5, 8, 9, 5, 2],
    goal: ["Hitung banyak kode yang berbeda, kemunculan tambahan, dan kode yang muncul lebih dari sekali.", "Count distinct codes, extra occurrences and distinct codes that repeat."],
    labels: [["Kode unik", "Tambahan", "Kode berulang"], ["Distinct", "Extra", "Repeated codes"]],
    solve: (x: number[]) => [new Set(x).size, x.length-new Set(x).size, new Set(x.filter((n,i)=>x.indexOf(n)!==i)).size],
    tip: ["Kode 5 muncul tiga kali. Itu satu kode berulang dengan dua kemunculan tambahan.", "Code 5 occurs three times. That makes one repeated code with two extra occurrences."] },
];

export function MathPractice({ lang }: {lang: Lang}) {
  const id = lang === "id", l = id ? 0 : 1;
  const [index, choose] = useState(0);
  const [answers, edit] = useState(["", "", ""]);
  const [checked, check] = useState(false);
  const example = examples[index];
  const key = example.solve(example.values);
  const marks = answers.map((a,i)=>/^\d+$/.test(a) && Number(a)===key[i]);
  function switchTo(i: number) {
    choose(i);
    edit(["", "", ""]);
    check(false);
  }
  return <details className="math-practice">
    <summary>{id ? "Latihan menghitung tanpa alat" : "Practice without tools"}<ChevronDown size={17} aria-hidden /></summary>
    <div className="math-options" role="group" aria-label={id ? "Latihan" : "Exercises"}>
      {examples.map((entry,i)=><button type="button" key={i} aria-pressed={i===index}
        onClick={()=>switchTo(i)}>{entry.title[l]}</button>)}
    </div>
    <p>{example.goal[l]}</p>
    <div className="math-values">{example.values.map((value,i)=>
      <span key={i}>{value}{i<example.values.length-1 ? "," : ""}</span>)}</div>
    <form onSubmit={e=>{e.preventDefault();check(true)}}>
      <div className="math-fields">{example.labels[l].map((label,i)=>
        <label key={label}>{label}
          <input type="text" inputMode="numeric" autoComplete="off" value={answers[i]} maxLength={6}
            aria-invalid={checked && !marks[i]} onChange={e=>{
              edit(answers.map((v,j)=>i===j ? e.target.value : v));
            }} />
          {checked && <small>{marks[i] ? (id?"Tepat":"Correct") : (id?"Periksa lagi":"Check again")}</small>}
        </label>)}</div>
      <p role="status">{checked ? marks.filter(Boolean).length + "/3 · " + example.tip[l] :
        (id?"Jawaban diperiksa di perangkat Anda.":"Answers are checked on your device.")}</p>
      <div className="math-options">
        <button type="submit" className="skill-btn primary">{id?"Periksa angka":"Check answers"}</button>
        <button type="button" onClick={()=>switchTo(index)}><RotateCcw size={15} aria-hidden />{id?"Ulangi":"Reset"}</button>
      </div>
    </form>
  </details>;
}
