"use client";

import { useState } from "react";
import { type Lang } from "@/lib/i18n";

const pair = (id: string, en: string) => ({ id, en });
const scenarios = [
  {
    title: pair("Respons simpan hilang", "Save response lost"),
    steps: [
      { prompt: pair("Draf disalin ke aplikasi lain. Apa yang diperiksa?", "A draft was copied to another app. What do you check?"),
        options: [pair("Akun dan tujuan aktif", "Active account and destination"), pair("Koordinat tombol lama", "Old button coordinates")], correct: 0 },
      { prompt: pair("Respons hilang setelah simpan. Apa langkah berikutnya?", "The save response was lost. What comes next?"),
        options: [pair("Kirim ulang dengan ID baru", "Resubmit with a new ID"), pair("Periksa tanda terima dengan ID lama", "Check the receipt with the original ID")], correct: 1 },
      { prompt: pair("Tanda terima menunjukkan sudah tersimpan. Apa hasilnya?", "The receipt shows the save completed. What is the result?"),
        options: [pair("Verifikasi satu catatan lalu selesai", "Verify one record and finish"), pair("Simpan sekali lagi", "Save again")], correct: 0 },
    ],
  },
  {
    title: pair("Izin berubah", "Permission changed"),
    steps: [
      { prompt: pair("Akun berubah sebelum tindakan. Apa yang dilakukan?", "The account changes before acting. What should you do?"),
        options: [pair("Gunakan persetujuan lama", "Reuse the old approval"), pair("Periksa ulang akun dan izin", "Recheck account and permission")], correct: 1 },
      { prompt: pair("Izin ditolak. Apa langkah aman?", "Permission is denied. What is the safe next step?"),
        options: [pair("Hentikan tindakan dan laporkan", "Stop the action and report it"), pair("Coba akun lain tanpa izin", "Try another account without permission")], correct: 0 },
    ],
  },
  {
    title: pair("Revisi tujuan", "Goal revision"),
    steps: [
      { prompt: pair("Hasil lama tiba setelah tujuan berubah. Apa yang diperiksa?", "An old result arrives after the goal changes. What do you check?"),
        options: [pair("Revisi tujuan aktif", "The active goal revision"), pair("Hanya waktu selesai", "Only completion time")], correct: 0 },
      { prompt: pair("Revisi hasil tidak cocok. Apa tindakan berikutnya?", "The result revision does not match. What comes next?"),
        options: [pair("Terapkan hasil lama", "Apply the old result"), pair("Tolak hasil dan lanjutkan revisi aktif", "Reject it and continue the active revision")], correct: 1 },
    ],
  },
];

export function RecoverySimulator({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "retry" | null>(null);
  const scenario = scenarios[selected];
  const current = scenario.steps[step];
  function reset(index: number) { setSelected(index); setStep(0); setFeedback(null); }
  return <section aria-labelledby="recovery-title">
    <h3 className="skill-subheading" id="recovery-title">{id ? "Simulasi pemulihan bertahap" : "Step-by-step recovery simulation"}</h3>
    <p>{id ? "Latihan lokal ini tidak mengakses aplikasi atau model AI." : "This local exercise does not access apps or AI models."}</p>
    <label>{id ? "Skenario" : "Scenario"}{" "}
      <select value={selected} onChange={event => reset(Number(event.target.value))}>
        {scenarios.map((item, index) => <option key={item.title.en} value={index}>{item.title[lang]}</option>)}
      </select>
    </label>
    <ol aria-label={id ? "Kemajuan" : "Progress"}>
      {scenario.steps.map((_, index) => <li key={index} aria-current={index === step ? "step" : undefined}>
        {id ? "Langkah" : "Step"} {index + 1} {index < step ? "✓" : ""}
      </li>)}
    </ol>
    {current ? <>
      <p>{current.prompt[lang]}</p>
      <div className="skill-feature-list">{current.options.map((option, index) =>
        <button type="button" className="skill-reference" key={index} onClick={() => {
          if (index === current.correct) { setStep(step + 1); setFeedback("correct"); }
          else setFeedback("retry");
        }}>{option[lang]}</button>)}</div>
    </> : <p>{id ? "Skenario selesai." : "Scenario completed."}</p>}
    {feedback && <p role="status">{feedback === "correct" ? (id ? "Tepat." : "Correct.") : (id ? "Periksa kembali dan coba lagi." : "Review the state and try again.")}</p>}
    <button type="button" className="skill-reference" onClick={() => reset(selected)}>{id ? "Ulangi" : "Restart"}</button>
  </section>;
}
