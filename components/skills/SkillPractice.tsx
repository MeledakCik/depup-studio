"use client";

import { MarkComplete } from "./SkillLibrary";
import { remember, useLastExercise } from "./SkillShelf";
import { ArrowRight, Check, Download, RotateCcw } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import { SkillIcon } from "./SkillIcon";
import practice from "./practice.json";

type Props = { skill: SkillId; lang: Lang };

function Sample({ skill, lang, a, b }: Props & { a: boolean; b: boolean }) {
  const id = lang === "id";
  const t = (indo: string, english: string) => id ? indo : english;
  const number = (value: number) => value.toLocaleString(id ? "id-ID" : "en-US");
  function metric(label: string, value: string, fraction: number, note: string) {
    return <div className="lab-metric"><span>{label}</span><b>{value}</b>
      <i><i style={{ width: Math.min(100, fraction * 100) + "%" }} /></i><small>{note}</small></div>;
  }
  switch (skill) {
    case "web-ui-design":
      return <div className="lab-checkout"><span>360 px · {t("Keranjang", "Basket")}</span>
        {a && <strong>Total {t("Rp125.000", "$12.50")}</strong>}
        <div style={{width: b ? "100%" : "146%", textAlign: b ? "center" : "right"}}>{t("Bayar sekarang", "Pay now")}</div>
      </div>;
    case "natural-writing":
      return <blockquote>{a ? t("Kirim dokumen", "Send the document") : t("Mohon dilakukan pengiriman dokumen", "It is requested that the document be sent")}{b && t(" sebelum Jumat", " before Friday")}.</blockquote>;
    case "research-data-analysis":
      return metric(t("Konversi", "Conversion"), (a ? "20 / 100" : "2 / 10") + " = 20%", .2, b ? t("Duplikasi diperiksa", "Duplicates checked") : t("Data sementara", "Provisional data"));
    case "business-intelligence": {
      const gap = (a ? 0 : 200) + (b ? 0 : 100);
      return metric(t("Selisih omzet", "Revenue gap"), (id ? "Rp" : "$") + number(id ? gap * 1000 : gap), gap / 300,
        (id ? "Zona waktu Rp200.000 · Retur Rp100.000" : "Time zone $200 · Refunds $100"));
    }
    case "deep-research-council":
      return <div className="lab-plans">{["A", "B"].map((plan, i) => <div key={plan}>
        <span>{t("Paket", "Plan")} {plan}</span><b>{id ? ["Rp120.000", "Rp180.000"][i] : ["$12", "$18"][i]}</b>
        <small>{a ? (i ? t("Melebihi batas", "Over budget") : t("Sesuai anggaran", "Within budget")) : "—"}</small>
      </div>)}{b && <small>{t("Harga perpanjangan perlu sumber resmi", "Check official renewal prices")}</small>}</div>;
    case "ai-video-production":
      return <div className="lab-reel">{[t("Masalah", "Problem"), "Demo", t("Hasil", "Result")].map((label,i) => {
        const seconds = [a ? 4 : 0, 15 - (a ? 4 : 0) - (b ? 4 : 0), b ? 4 : 0][i];
        return seconds > 0 && <span key={label} style={{flex:seconds}}>{label}<b>{seconds}s</b></span>;
      })}</div>;
    case "debugging-and-observability":
      return metric(a ? "210 → 480 ms" : "480 ms", b ? "410 + 70 ms" : "480 ms", b ? 410/480 : 1, b ? t("Kueri + jaringan", "Query + network") : t("Total respons", "Total response"));
    case "performance-and-cost-engineering":
      return metric(t("Biaya per ekspor", "Cost per export"), !a ? "—" : id ? "Rp" + number(100000 / (b ? 200 : 250)) : "$" + (100 / (b ? 200 : 250)).toFixed(2), b ? .8 : 1, b ? t("200 sukses dari 250", "200 of 250 succeeded") : t("250 percobaan", "250 attempts"));
    case "localization-engineering":
      return <blockquote>Download · {a ? "1 file" : "1 files"}{b ? " · 0 files · 2 files" : ""}</blockquote>;
    case "ios-development":
      return <blockquote>{t("Pilihan", "Selection")} {a ? "B" : "A"} → {t("Layar", "Screen")} {a && b ? "B" : "A"}</blockquote>;
    default: return null;
  }
}

export function Practice({ skill, lang, onUse }: Props & { onUse: () => void }) {
  const id = lang === "id";
  const last = useLastExercise();
  const a = last?.skill === skill && last.a;
  const b = last?.skill === skill && last.b;
  const [title, one, whyOne, two, whyTwo] = practice[skill][lang];
  const sample = scenarios[skill][lang];
  const name = catalog.find(item => item.id === skill)!.name;
  const complete = a && b;
  const output = complete ? sample.output : [!a && whyOne, !b && whyTwo].filter(Boolean).join(" ");
  const report = [name, sample.task, "", (a ? "[x] " : "[ ] ") + one, (b ? "[x] " : "[ ] ") + two, "", output,
    "", id ? "Contoh latihan lokal · Depup Studio" : "Local practice example · Depup Studio"].join("\n");

  return <div className="lab-wrap">
    <div className="lab-stage">
      <div className="lab-controls">
        <div className="case-byline"><SkillIcon id={skill} /><strong>{name}</strong></div>
        <h3>{sample.task}</h3>
        <p>{id ? "Pilih tindakan dan amati hasilnya. Latihan ini memakai data contoh di browser, tanpa menjalankan AI." :
          "Choose actions and watch the result. This practice uses sample data in your browser without running AI."}</p>
        {[[one, a], [two, b]].map(([text, on], index) => <button key={index} type="button" className="lab-step" aria-pressed={Boolean(on)}
          onClick={() => remember({ skill, a: index ? a : !a, b: index ? !b : b })}>
          <span>{on ? <Check size={16} aria-hidden /> : index + 1}</span>{text}
        </button>)}
      </div>
      <div className="lab-output" aria-live="polite" aria-atomic="true">
        <header><strong>{title}</strong><span>{Number(a) + Number(b)} / 2</span></header>
        <Sample skill={skill} lang={lang} a={a} b={b} />
        <div className="lab-report">
          <strong>{complete ? (id ? "Contoh hasil" : "Example result") : (id ? "Perlu diperiksa" : "Needs review")}</strong>
          <p>{output}</p>
        </div>
        <div className="lab-tools">
          <a download={skill + "-" + lang + ".txt"} href={"data:text/plain;charset=utf-8," + encodeURIComponent(report)}><Download size={16} />{id ? "Unduh catatan" : "Save notes"}</a>
          <button type="button" disabled={!a && !b} onClick={() => remember(null)}><RotateCcw size={15} />{id ? "Ulangi" : "Reset"}</button>
        </div>
      </div>
    </div>
    <div className="film-links">
      {complete && <MarkComplete lang={lang} skill={skill} />}
      <a className="skill-inline" onClick={onUse} href="#builder">{id ? "Buat prompt dari latihan" : "Use this practice in a prompt"} <ArrowRight size={16} /></a>
      <a className="skill-inline" href="#toolkit">{id ? "Template dan pemeriksaan" : "Templates and checks"} <ArrowRight size={16}/></a>
      <a className="skill-inline" href="#preview">{id ? "Bandingkan jawaban AI" : "Compare AI answers"} <ArrowRight size={16} /></a>
    </div>
  </div>;
}

// Illustrative values for the small result cards, independent of the scored answers.
const cards: Partial<Record<SkillId, [string,string,string][]>> = {
  "software-testing": [["Pesanan","Order","#A101"],["Kirim ulang","Retry","#A101"],["Transaksi","Transactions","1"]],
  "application-security": [["Faktur A","Invoice A","#1002"],["Akun A","Account A","200"],["Akun B","Account B","403"]],
  "mcp-workspace": [["Profil","Profile","Demo"],["Draf","Drafts","1"],["Terkirim","Sent","0"]],
  "academic-writing": [["Populasi","Population","240"],["Sampel","Sample","60"],["Respons","Responses","48"]],
  "ai-llm-engineering": [["Panduan","Manual","§ 4.2"],["Kutipan","Quotes","1"],["Referensi","References","1"]],
  "product-discovery-and-specs": [["Draf","Draft","#24"],["Revisi","Revision","03"],["Buka ulang","Reopened","✓"]],
  "ui-component-motion": [["Panel","Panel","Filter"],["Tutup","Close","Esc"],["Fokus","Focus","Filter"]],
  "android-compose": [["Draf","Draft","V2"],["Rotasi","Rotation","90°"],["Draf aktif","Active draft","V2"]],
  "project-scaffolding": [["Tambah","Add","+1"],["Simpan","Save","✓"],["Muat ulang","Reload","1"]],
  "platform-migration": [["Sumber","Source","Web"],["Target","Target","Desktop"],["Berkas uji","Test file",".csv"]],
  "database-and-storage": [["Pesanan","Orders","120"],["Dipulihkan","Restored","120"],["Selisih nilai","Amount delta","0"]],
  "api-backend-architecture": [["ID operasi","Operation ID","A-12"],["POST 1","POST 1","#325"],["POST 2","POST 2","#325"]],
  "mcp-server-development": [["SKU","SKU","CP-9"],["Stok","Stock","64"],["Waktu","Time","09:25 UTC"]],
  "technical-docs-and-adr": [["Keputusan","Decision","ADR-07"],["Ekspor","Export","CSV"],["Metode","Method","Queue"]],
  "infrastructure-iac": [["Lingkungan","Environment","Staging"],["Layanan aktif","Healthy","4 / 4"],["Pemulihan","Rollback","v1.2"]],
  "release-engineering": [["Paket","Package","v2.3"],["Catatan","Notes","v2.3"],["Pemulihan","Rollback","v2.2"]],
  "incident-response-and-forensics": [["Peringatan","Alert","09:12"],["Bukti","Evidence","EV-21"],["Penanggung jawab","Owner","IR-02"]],
  "skill-security-audit": [["Folder","Folder","/project"],["Izin baca","Read","1"],["Izin tertunda","Pending","1"]],
  "codebase-memory": [["Keputusan","Decision","ADR-03"],["Format","Format","CSV"],["Revisi","Revision","04"]],
  "hermes-agent": [["Profil","Profile","Local"],["Folder","Folder","skills/"],["Skill aktif","Active skills","1"]],
  "skill-development-and-evaluation": [["Kerangka tesis","Thesis outline","✓"],["Undangan","Invitation","—"],["Uji pemilihan","Routing tests","2 / 2"]],
  "agent-evaluation-observability": [["Kasus","Cases","12"],["Lulus","Pass","9"],["Bukti kurang","Unverified","3"]],
  "token-efficiency": [["Sebelum","Before","650"],["Sesudah","After","425"],["Referensi","References","3 / 3"]],
  "desktop-development": [["Draf","Draft","v3"],["Batal","Cancel","Esc"],["Draf aktif","Active draft","v3"]],
  "accessibility-engineering": [["Nama","Name","Tab 1"],["Email","Email","Tab 2"],["Daftar","Sign up","Tab 3"]],
  "document-intelligence": [["Faktur","Invoice","#891"],["Halaman","Page","02"],["Total","Total","—"]],
  "usage-limit-recovery": [["Draf","Draft","✓"],["Sumber","Sources","3 / 5"],["Tertunda","Pending","2"]],
};

export function GallerySample({ lang, skill }: Props) {
  const rows = cards[skill];
  return <div className="gallery-art">
    <div className="gallery-label"><SkillIcon id={skill} />{lang === "id" ? "Contoh" : "Sample"}</div>
    {rows ? <dl>{rows.map(([indo,en,value]) => <div key={en}><dt>{lang === "id" ? indo : en}</dt><dd>{value}</dd></div>)}</dl>
      : <Sample lang={lang} skill={skill} a b />}
  </div>;
}
