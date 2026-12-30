"use client";

import { useRef, useState } from "react";
import { ArrowRight, ShoppingBag, ChartColumn, GraduationCap, Minus, Plus, FileDown, PlayCircle } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import { Player } from "./SkillVideo";
import { SkillExample } from "./SkillExamples";
import { projects } from "./skill-projects";

const cases = [
  {
    skill: "web-ui-design", Icon: ShoppingBag, label: ["Website", "Website"],
    goal: ["Tampilkan total sebelum pembeli membayar.", "Show the total before checkout."],
    action: ["Ubah jumlah barang. Cek perubahan total beserta ongkir.", "Change the quantity. Check the total including delivery."],
    method: ["Pisahkan subtotal dan ongkir, lalu hitung ulang setiap kali jumlah berubah.", "Separate items from delivery and recalculate when the quantity changes."],
    limit: ["Harga contoh tanpa pajak atau diskon. Tidak ada transaksi.", "Sample prices exclude tax and discounts. No payment is processed."],
    test: ["2 × Rp100.000 + Rp25.000 = Rp225.000", "2 × $10 + $2.50 = $22.50"],
  }, {
    skill: "business-intelligence", Icon: ChartColumn, label: ["Dasbor", "Dashboard"],
    goal: ["Cari penyebab selisih omzet.", "Explain the revenue gap."],
    action: ["Samakan zona waktu dan kurangi retur untuk mencocokkan laporan.", "Align time zones and deduct refunds to reconcile the reports."],
    method: ["Bandingkan dua laporan pada hari yang sama. Pisahkan penjualan di luar periode dan transaksi yang diretur.", "Compare the same business day. Exclude out-of-period sales, then account for refunds."],
    limit: ["Dua koreksi pada data contoh. Transaksi sumber tetap perlu diperiksa.", "Two adjustments on sample data. Check the underlying transactions before drawing conclusions."],
    test: ["Rp1.300.000 − Rp200.000 − Rp100.000 = Rp1.000.000", "$1,300 − $200 − $100 = $1,000"],
  }, {
    skill: "academic-writing", Icon: GraduationCap, label: ["Riset", "Research"],
    goal: ["Tulis temuan survei sesuai bukti.", "Write a finding the data supports."],
    action: ["Pilih kelompok responden dan periksa apakah kesimpulannya berlaku.", "Select a respondent group and check how far the conclusion can go."],
    method: ["Hitung proporsi jawaban positif per kelompok. Sertakan ukuran sampel dan batas generalisasi.", "Report the proportion of positive responses by group, sample size and limits on generalization."],
    limit: ["Data simulasi. Sampel sukarela ini tidak mewakili seluruh populasi.", "Simulated data. This voluntary sample cannot represent the whole population."],
    test: ["Kelas A · 15/20 = 75%. Kelas B · 9/20 = 45%. Gabungan · 24/40 = 60%.", "Class A · 15/20 = 75%. Class B · 9/20 = 45%. Combined · 24/40 = 60%."],
  },
] as const;
type Story = typeof cases[number];

function Experiment({story, lang}:{story:Story; lang:Lang}) {
  const id = lang === "id";
  const [count,setCount] = useState(1);
  const [zone,setZone] = useState(false);
  const [refund,setRefund] = useState(false);
  const [group,setGroup] = useState(0);
  const money = (n:number) => id ? "Rp" + (n * 1000).toLocaleString("id-ID") : "$" + n.toLocaleString("en-US",{minimumFractionDigits: story.skill === "web-ui-design" ? 2 : 0});
  if (story.skill === "web-ui-design") {
    const price = id ? 100 : 10, fee = id ? 25 : 2.5;
    return <div className="story-shop">
      <div><span className="shop-product"><ShoppingBag size={21}/>{id?"Tas kanvas":"Canvas tote"}</span>
        <div className="shop-counter">
          <button type="button" disabled={count===1} aria-label={id?"Kurangi":"Decrease"} onClick={()=>setCount(count-1)}><Minus size={16}/></button>
          <b>{count}</b>
          <button type="button" disabled={count===9} aria-label={id?"Tambah":"Increase"} onClick={()=>setCount(count+1)}><Plus size={16}/></button>
        </div>
      </div>
      <div><span>{count} × {money(price)}</span><span>{money(count*price)}</span></div>
      <div><span>{id?"Ongkos kirim":"Delivery"}</span><span>{money(fee)}</span></div>
      <div><strong>Total</strong><output>{money(price*count+fee)}</output></div>
    </div>;
  }
  if (story.skill === "business-intelligence") {
    const sales = 1300 - (zone ? 200 : 0) - (refund ? 100 : 0);
    return <div className="story-sales">
      {[sales,1000].map((value,i)=><div key={i}>
        <span>{(id?["Toko","Keuangan"]:["Store","Finance"])[i]} <b>{money(value)}</b></span>
        <div><i style={{width:100*value/1300+"%"}}/></div>
      </div>)}
      <div className="story-adjust">
        <label><input type="checkbox" checked={zone} onChange={e=>setZone(e.target.checked)}/>{id?"Zona waktu":"Time zone"}</label>
        <label><input type="checkbox" checked={refund} onChange={e=>setRefund(e.target.checked)}/>{id?"Retur":"Refunds"}</label>
      </div>
      <output>{id?"Selisih":"Gap"} · {money(sales-1000)}</output>
    </div>;
  }
  const [yes,n] = [[24,40],[15,20],[9,20]][group];
  return <div className="story-survey">
    <div role="group" aria-label={id?"Responden":"Respondents"}>
      {(id?["Semua","Kelas A","Kelas B"]:["All","Class A","Class B"]).map((label,i)=><button key={label}
        type="button" aria-pressed={group===i} onClick={()=>setGroup(i)}>{label}</button>)}
    </div>
    <div className="survey-dots" aria-hidden>{Array.from({length:n},(_,i)=><i key={i} data-yes={i<yes}/>)}</div>
    <output>{id?`${yes} dari ${n} responden (${yes*100/n}%) menyatakan puas.`:`${yes} of ${n} respondents (${yes*100/n}%) reported satisfaction.`}</output>
    <small>{story.limit[id?0:1]}</small>
  </div>;
}

export function SkillStories({lang, onSelect}:{lang:Lang;onSelect:(key:SkillId,project:number)=>void}){
  const [active,setActive] = useState(0);
  const [video,setVideo] = useState(false);
  const videoArea = useRef<HTMLDivElement>(null);
  const id = lang==="id", l=id?0:1;
  const story = cases[active];
  const name = catalog.find(entry=>entry.id===story.skill)!.name;
  const project = projects.findIndex(p=>p.steps.some(([key])=>key===story.skill));
  const choose = () => onSelect(story.skill,project);
  const report = [name,story.goal[l],story.method[l],story.test[l],story.limit[l]].join("\n\n");
  return <section id="stories" className="skill-width story-stage" aria-label={id?"Contoh hasil interaktif":"Interactive examples"}>
    <div className="story-picker" role="group" aria-label={id?"Pilih contoh":"Select example"}>
      {cases.map(({skill,label,Icon},i)=><button type="button" key={skill} aria-pressed={active===i} onClick={()=>{
        if (active!==i) {setActive(i); setVideo(false);}
      }}><Icon size={16}/>{label[l]}</button>)}
    </div>
    <div className="story-body" key={story.skill}>
      <div className="story-copy">
        <span className="guide-eyebrow">{name}</span>
        <h2>{story.goal[l]}</h2>
        <p>{story.action[l]}</p>
        <button type="button" className="skill-inline" aria-expanded={video} aria-controls="story-film" onClick={()=>{
          setVideo(!video);
          if (!video) requestAnimationFrame(()=>videoArea.current?.scrollIntoView({block:"center"}));
        }}><PlayCircle size={18}/>{video?(id?"Tutup video":"Close video"):(id?"Tonton proses":"Watch walkthrough")} · 0:18</button>
      </div>
      <div className="story-output">
        <small>{id?"Pratinjau interaktif · Data contoh":"Interactive preview · Sample data"}</small>
        <Experiment story={story} lang={lang}/>
      </div>
    </div>
    <div ref={videoArea} id="story-film" hidden={!video}>
      {video && <Player skill={story.skill} lang={lang} edition="story" startOpen/>}
    </div>
    <details className="story-notes" key={"case"+active}>
      <summary>{id?"Lihat proses, hasil uji, dan batasan":"Process, test results and limitations"}</summary>
      <dl>{[story.method,story.test,story.limit].map((entry,i)=><div key={i}>
        <dt>{(id?["Langkah","Hasil uji browser","Batas contoh"]:["Method","Browser test result","Scope"])[i]}</dt>
        <dd>{entry[l]}</dd>
      </div>)}</dl>
      <SkillExample lang={lang} title={id?"Prompt proyek":"Project prompt"} prompt={[name,story.goal[l],story.method[l],story.test[l],story.limit[l]].join("\n")}/>
      <div className="film-links">
        <a href="#projects" className="skill-inline" onClick={choose}>{id?"Lanjut ke proyek tiga skill":"Continue to the three-skill project"} <ArrowRight size={16}/></a>
        <a className="skill-inline" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(report)} download={story.skill+"-"+lang+".txt"}><FileDown size={16}/> TXT</a>
        <a className="skill-inline" href="https://github.com/MeledakCik/depup-studio/blob/main/scripts/skill-showcase/stories.cjs">{id?"Skrip pengujian":"Test script"} ↗</a>
      </div>
    </details>
  </section>;
}
