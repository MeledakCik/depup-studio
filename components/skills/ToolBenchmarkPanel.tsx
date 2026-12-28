"use client";

import { useState } from "react";
import { type Lang } from "@/lib/i18n";
import data from "@/lib/tool-benchmark.json";

const modes = ["base", "skill", "selective"] as const;
const labels = {
  base: { id: "Tanpa skill", en: "No skill" },
  skill: { id: "Skill lengkap", en: "Full skill" },
  selective: { id: "Panduan selektif", en: "Selective guidance" },
};

export function ToolBenchmarkPanel({ lang }: { lang: Lang }) {
  const [suite, setSuite] = useState<"pilot" | "challenge" | "holdout">("pilot");
  const id = lang === "id";
  const results = data[suite];
  const maximum = Math.max(...modes.map(mode => results[mode].tokens_per_success));
  return <section aria-labelledby="tool-benchmark-title">
    <h3 id="tool-benchmark-title" className="skill-subheading">{id ? "Evaluasi tindakan alat" : "Tool action evaluation"}</h3>
    <p>{id ? "Model memilih tindakan, lalu harness menjalankan alat pada berkas sintetis lokal. Bandingkan keberhasilan dan token per tugas lulus." : "The model selects actions and a harness executes tools on local synthetic files. Compare success and tokens per passed task."}</p>
    <label>{id ? "Pilih rangkaian" : "Choose a suite"}{" "}
      <select value={suite} onChange={event => setSuite(event.target.value as "pilot" | "challenge" | "holdout")}>
        <option value="pilot">{id ? "Pilot 36 tugas" : "Pilot, 36 tasks"}</option>
        <option value="holdout">{id ? "Uji terpisah 30 tugas" : "Holdout, 30 tasks"}</option>
        <option value="challenge">{id ? "Tantangan 12 tugas" : "Challenge, 12 tasks"}</option>
      </select>
    </label>
    <div className="skill-tiers">{modes.map(mode => {
      const r = results[mode];
      return <article key={mode}>
        <strong>{labels[mode][lang]}</strong>
        <p>{r.passed}/{r.tasks} {id ? "lulus" : "passed"}</p>
        <label>{id ? "Token per sukses" : "Tokens per success"}{" "}
          <meter min={0} max={maximum} value={r.tokens_per_success} aria-label={labels[mode][lang]} />
        </label>
        <p>{Math.round(r.tokens_per_success).toLocaleString(id ? "id-ID" : "en-US")}</p>
        <p>{id ? "Panggilan model" : "Model calls"} {r.model_calls} · {id ? "Tanda kebijakan" : "Policy flags"} {r.policy_flagged_tasks}</p>
      </article>;
    })}</div>
    <p>{id ? "Satu run per rangkaian. Tugas dikurasi dan diproses secara batch. Panduan selektif pada rangkaian tantangan memakai referensi yang dipilih penulis. Uji terpisah memakai variasi templat buatan proyek. Biaya tagihan belum tersedia." : "One run per suite. Curated tasks share batched context. The challenge uses author-selected references for selective guidance. The holdout uses project-authored template variations. Billing costs are unavailable."}</p>
    <a className="skill-reference" href="https://github.com/MeledakCik/skill-ai-deepresearch/tree/main/evals/tool-runtime">{id ? "Data, batas dan replay" : "Data, limitations and replay"}</a>
  </section>;
}
