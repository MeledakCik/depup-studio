"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Timer, X } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export type Trial = { start: number; picked?: boolean; built?: boolean };
type Summary = { seconds: number; picked: boolean; built: boolean; ease: string; obstacle: string };

export function SkillTryout({ lang, trial, onChange }: {
  lang: Lang; trial: Trial | null; onChange: (value: Trial | null) => void;
}) {
  const id = lang === "id";
  const [summary, setSummary] = useState<Summary | null>(null);
  const [ease, setEase] = useState("");
  const [obstacle, setObstacle] = useState("");
  const task = id ? "Cari skill untuk membaca tabel PDF. Lihat contoh hasilnya, lalu buat prompt dengan contoh tugas yang tersedia." :
    "Find the skill for reading PDF tables. Review its sample result, then build a prompt using the example task.";
  const ratings = [["easy", "Mudah", "Easy"], ["okay", "Cukup mudah", "Fairly easy"], ["hard", "Sulit", "Difficult"]];
  const issues = [
    ["none", "Tidak ada", "None"], ["find", "Menemukan skill", "Finding a skill"],
    ["sample", "Memahami hasil", "Understanding the result"], ["build", "Membuat prompt", "Building a prompt"],
  ];

  function reset() {
    onChange(null);
    setSummary(null);
    setEase("");
    setObstacle("");
  }
  function finish() {
    if (!trial || !ease || !obstacle) return;
    setSummary({
      seconds: Math.round((performance.now() - trial.start) / 1000),
      picked: !!trial.picked, built: !!trial.built, ease, obstacle,
    });
    onChange(null);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ task: "pdf-table", lang, ...summary }, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "depup-skills-tryout.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <section id="usability" className="skill-width" aria-labelledby="tryout-title">
    <div className="tryout-title"><Timer size={21} aria-hidden="true" />
      <h2 id="tryout-title">{id ? "Pertama kali di sini?" : "First time here?"}</h2>
    </div>
    {!summary && <p>{task}</p>}
    {!trial && !summary && <>
      <p>{id ? "Uji coba ini sukarela. Durasi, langkah yang selesai, dan penilaian Anda hanya disimpan sementara di halaman ini. Isi prompt tidak direkam. Untuk membagikan hasil, unduh sebelum meninggalkan halaman." :
        "This optional test tracks time, skill selection, prompt completion and your ratings on this page only. It does not record prompt text. Download your results if you want to share them."}</p>
      <a href="#start" className="skill-inline" onClick={() => onChange({ start: performance.now() })}>
        {id ? "Mulai uji coba" : "Start the test"} <ArrowUpRight size={15} />
      </a>
    </>}
    {trial && <>
      <a className="trial-return" href="#usability">
        <Timer size={15} />{trial.built ? (id ? "Nilai pengalaman" : "Rate this test") : (id ? "Kembali ke uji coba" : "Return to test")}
      </a>
      <p>{id ? "Anda boleh selesai meskipun menemui kendala." : "You can finish even if you got stuck."}</p>
      <fieldset><legend>{id ? "Seberapa mudah tugas ini?" : "How easy was the task?"}</legend>
        {ratings.map(([key, indo, en]) => <label key={key}><input type="radio" name="ease" checked={ease === key} onChange={() => setEase(key)} />{id ? indo : en}</label>)}
      </fieldset>
      <fieldset><legend>{id ? "Bagian yang paling menyulitkan?" : "What was hardest?"}</legend>
        {issues.map(([key, indo, en]) => <label key={key}><input type="radio" name="obstacle" checked={obstacle === key} onChange={() => setObstacle(key)} />{id ? indo : en}</label>)}
      </fieldset>
      <div className="skill-actions">
        <button type="button" className="skill-btn primary" disabled={!ease || !obstacle} onClick={finish}>{id ? "Lihat hasil" : "Show results"}</button>
        <button type="button" className="skill-inline" onClick={reset}><X size={16} />{id ? "Batalkan dan hapus" : "Cancel and clear"}</button>
      </div>
    </>}
    {summary && <div role="status">
      <p>{summary.seconds} {id ? "detik" : "seconds"} · {summary.picked ? (id ? "Skill PDF dipilih" : "PDF skill selected") : (id ? "Skill PDF belum dipilih" : "PDF skill not selected")} · {summary.built ? (id ? "Prompt PDF dibuat" : "PDF prompt built") : (id ? "Prompt PDF belum dibuat" : "PDF prompt not built")}</p>
      <p>{ratings.find(row => row[0] === summary.ease)?.[id ? 1 : 2]} · {id ? "Kendala" : "Obstacle"} — {issues.find(row => row[0] === summary.obstacle)?.[id ? 1 : 2]}</p>
      <div className="skill-actions">
        <button type="button" className="skill-btn primary" onClick={download}><Download size={16} />{id ? "Unduh hasil" : "Download results"}</button>
        <button type="button" className="skill-inline" onClick={reset}>{id ? "Hapus hasil" : "Clear results"}</button>
      </div>
    </div>}
  </section>;
}
