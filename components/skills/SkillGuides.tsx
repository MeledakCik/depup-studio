"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Menu, X } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { SkillExample } from "./SkillExamples";

export function SkillNavigation({ lang, hub }: { lang: Lang; hub: string }) {
  const id = lang === "id";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("overview");

  useEffect(() => {
    if (hub) return;
    const sections = ["start", "catalog", "builder", "how-it-works", "installation", "workspace", "learning-paths", "quality", "faq"]
      .map(anchor => document.getElementById(anchor)).filter((el): el is HTMLElement => !!el);
    function track() {
      const current = sections.filter(el => !el.closest("details:not([open])") && el.getBoundingClientRect().top <= 110).at(-1);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "faq" : current?.id ?? "overview");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    document.addEventListener("toggle", track, true);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      document.removeEventListener("toggle", track, true);
    };
  }, [hub]);

  return (
    <nav aria-label={id ? "Panduan skill" : "Skill guide"} className="skill-nav"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}>
      <button type="button" aria-label="Menu" aria-controls="guide-links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div id="guide-links" data-open={open}>
        {[
          ["start", id ? "Mulai" : "Start"],
          ["catalog", id ? "Katalog" : "Catalog"],
          ["builder", "Prompt"],
          ["how-it-works", id ? "Panduan" : "Guide"],
          ["workspace", id ? "Koleksi" : "Library"],
          ["learning-paths", id ? "Latihan" : "Practice"],
          ["quality", id ? "Evaluasi" : "Results"],
          ["faq", id ? "Bantuan" : "Help"],
        ].map(([anchor, label]) => <a key={anchor} aria-current={(active === anchor || (active === "overview" && anchor === "start") || (active === "installation" && anchor === "how-it-works")) ? "location" : undefined} href={hub + "#" + anchor} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </nav>
  );
}

const tasks = [
  {
    skill: "deep-research-council", name: "Deep Research Council",
    label: { id: "Riset", en: "Research" },
    prompt: {
      id: "Bandingkan dua layanan hosting untuk situs dokumentasi tim kami. Anggaran kami Rp150.000 per bulan. Buat tabel harga dan batas pemakaian dengan tautan ke dokumentasi resmi.",
      en: "Compare two hosting services for our documentation site. Our budget is $10 per month. Make a table of prices and usage limits with links to the official documentation.",
    },
    result: {
      id: "Tabel perbandingan, sumber harga, dan rekomendasi sesuai anggaran. Buka tautannya untuk mengecek harga terbaru.",
      en: "A comparison table, pricing sources and a recommendation within budget. Open the links to verify current pricing.",
    },
  },
  {
    skill: "web-ui-design", name: "Web UI Design",
    label: { id: "Desain", en: "Design" },
    prompt: {
      id: "Tinjau halaman pembayaran di proyek ini. Pada layar 360 piksel, pembeli kesulitan menemukan total belanja. Usulkan tata letak baru dan jelaskan cara mengujinya.",
      en: "Review the checkout in this project. At 360 pixels wide, shoppers struggle to find the total. Suggest a new layout and explain how to test it.",
    },
    result: {
      id: "Usulan posisi total dan tombol bayar. Periksa apakah keduanya terlihat dan mudah dijangkau di ponsel.",
      en: "A proposed layout for the total and payment button. Check that both are visible and easy to reach on a phone.",
    },
  },
  {
    skill: "software-testing", name: "Software Testing",
    label: { id: "Pengujian", en: "Testing" },
    prompt: {
      id: "Susun skenario uji untuk formulir pemesanan saat koneksi terputus setelah tombol Kirim ditekan. Jelaskan cara memastikan pesanan tidak tercatat dua kali.",
      en: "Plan tests for an order form when the connection drops just after submission. Show how to verify that the order was recorded only once.",
    },
    result: {
      id: "Langkah uji beserta hasil yang diharapkan. Cocokkan nomor pesanan dengan catatan transaksi setelah mencoba lagi.",
      en: "Test steps and expected outcomes. Match the order number to transaction records after retrying.",
    },
  },
] as const;

export function SkillWalkthrough({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState(0);
  const task = tasks[selected];
  const before = [
    { id: "Pilih paket hosting yang murah.", en: "Choose an inexpensive hosting plan." },
    { id: "Buat total belanja lebih mudah dilihat.", en: "Make the order total easier to see." },
    { id: "Pastikan tombol Kirim bekerja.", en: "Check that Submit works." },
  ];
  const id = lang === "id";
  return (
    <div className="skill-walkthrough" id="examples">
      <div role="group" className="skill-tabs" aria-label={id ? "Contoh tugas" : "Example tasks"}>
        {tasks.map((item, index) => <button key={item.skill} type="button" aria-pressed={selected === index}
          onClick={() => setSelected(index)}>{item.label[lang]}</button>)}
      </div>
      <SkillExample key={task.skill} lang={lang} title={id ? "Contoh prompt" : "Example prompt"} prompt={(id ? "Gunakan " : "Use ") + task.name + ". " + task.prompt[lang]} />
      <div className="skill-result" aria-live="polite">
        <small>{id ? "Ilustrasi jawaban untuk tugas serupa. Hasil aktual bergantung pada model dan data." : "Illustrative answers for similar tasks. Actual results depend on the model and data."}</small>
        <div className="example-pair">
          <div><strong>{id ? "Tanpa panduan" : "Without guidance"}</strong><p>{before[selected][lang]}</p></div>
          <div><strong>{id ? "Dengan panduan" : "With guidance"}</strong><p>{scenarios[task.skill][lang].output}</p></div>
        </div>
        <strong><CheckCircle2 size={17} aria-hidden="true" /> {id ? "Hasil yang diharapkan" : "What to expect"}</strong>
        <p>{task.result[lang]}</p>
        <Link href={localePath("/skills/" + task.skill, lang)}>{task.name} <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
