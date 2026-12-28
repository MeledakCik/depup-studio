"use client";

import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Columns2, X } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";

export function SkillCompare({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const dialog = useRef<HTMLDialogElement>(null);
  const [slots, setSlots] = useState<(SkillId | "")[]>(["deep-research-council", "research-data-analysis", ""]);
  const fields = [
    ["audience", id ? "Cocok untuk" : "Audience"],
    ["inputs", id ? "Bahan yang diperlukan" : "What you need"],
    ["output", id ? "Contoh hasil" : "Example output"],
    ["boundary", id ? "Kapan memilih yang lain" : "When to choose another"],
  ] as const;
  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <Columns2 size={16} aria-hidden="true" />{id ? "Bandingkan" : "Compare"}
    </button>
    <dialog className="skill-compare" ref={dialog} aria-labelledby="compare-title">
      <div className="compare-title">
        <h2 id="compare-title">{id ? "Bandingkan skill" : "Compare skills"}</h2>
        <button type="button" aria-label={id ? "Tutup" : "Close"} onClick={() => dialog.current?.close()}><X size={21} /></button>
      </div>
      <p>{id ? "Pilih dua atau tiga skill. Contoh hasil bersifat ilustratif." : "Pick two or three skills. Outputs are illustrative examples."}</p>
      <div className="compare-fields">
        {slots.map((value, index) => <SkillSelect<SkillId | ""> key={index}
          lang={lang} id={"compare-" + index} label={"Skill " + (index + 1)} value={value}
          search={id ? "Cari tugas atau skill…" : "Search tasks or skills…"}
          onChange={next => setSlots(slots.map((item, i) => i === index ? next : item))}
          options={[
            ...(index === 2 ? [{ value: "" as const, label: id ? "Opsional" : "Optional" }] : []),
            ...skillOptions(lang).map(item => ({ ...item, disabled: value !== item.value && slots.includes(item.value) })),
          ]} />)}
      </div>
      <div className="compare-grid">
        {slots.map(key => {
          if (!key) return null;
          const item = catalog.find(skill => skill.id === key)!;
          return <article key={key}>
            <h3><Link href={localePath("/skills/" + key, lang)} onClick={() => dialog.current?.close()}>{item.name} <ArrowUpRight size={15} /></Link></h3>
            <p>{item.descriptions[lang]}</p>
            <dl>{fields.map(([field, title]) => <div key={field}><dt>{title}</dt><dd>{scenarios[key][lang][field]}</dd></div>)}</dl>
          </article>;
        })}
      </div>
    </dialog>
  </>;
}
