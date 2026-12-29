import { RoutingScore } from "./SkillEvidence";
import { Feedback } from "./SkillToolkit";
import { SkillContext } from "./SkillInsights";
import { MarkComplete } from "./SkillLibrary";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import evidence from "@/lib/skill-evidence.json";
import { scenarios } from "@/lib/skill-scenarios";
import type { SkillId } from "./catalog";

export function SkillFacts({ skill, lang }: { skill: SkillId; lang: Lang }) {
  const id = lang === "id";
  const guide = scenarios[skill][lang];
  const record = evidence[skill];
  const report = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/semantic-grading/runs/v18.4.0-merged/report.json";
  const hub = localePath("/skills", lang);
  const result = record.outcome === "pass" ? (id ? "Lulus penuh" : "Passed in full") : (id ? "Sebagian" : "Partial");
  return <section id="example-result" className="skill-practical">
    <h2 className="font-editorial-xl text-2xl sm:text-3xl">{id ? "Kapan memilih skill ini?" : "When should you use this skill?"}</h2>
    <dl className="guide-facts">
      <div><dt>{id ? "Untuk siapa" : "For whom"}</dt><dd>{guide.audience}</dd></div>
      <div><dt>{id ? "Siapkan" : "Inputs"}</dt><dd>{guide.inputs}</dd></div>
      <div><dt>{id ? "Kapan perlu skill lain" : "When to switch"}</dt><dd>{guide.boundary}</dd></div>
    </dl>
    <SkillContext skill={skill} lang={lang} />
    <div className="example-pair">
      <div><strong>{id ? "Contoh tugas" : "Example task"}</strong><p>{guide.task}</p></div>
      <div><strong>{id ? "Ilustrasi hasil" : "Illustrative output"}</strong><p>{guide.output}</p></div>
    </div>
    <Link className="skill-inline" href={hub + "?skill=" + skill + "#builder"}>{id ? "Sesuaikan prompt untuk tugas Anda" : "Build a prompt for your task"} →</Link>
    <div className="film-links">
      <a href={hub + "?skill=" + skill + "#preview"} className="skill-inline">{id ? "Bandingkan dua jawaban" : "Compare two answers"} →</a>
      <a href={"/skill-examples/" + lang + "/" + skill + ".pdf"} download className="skill-inline">{id ? "Unduh laporan" : "Download report"} · PDF</a>
      {skill === "business-intelligence" && <a href={hub + "?skill=" + skill + "#demos"} className="skill-inline">
        {id ? "Lihat rekaman latihan" : "Watch the walkthroughs"} →
      </a>}
      <a className="skill-inline" href={hub+"?skill="+skill+"#toolkit"}>{id?"Template dan pemeriksaan":"Templates and checks"} →</a>
      <MarkComplete skill={skill} lang={lang} />
    </div>
    <details className="skill-evidence">
      <summary>{id ? "Hasil uji jawaban tertulis" : "Written answer test"} · {result}</summary>
      <p>{id ? "Satu jawaban dari audit sintetis v18.3 dinilai ulang dengan rubrik v18.4. Model penulis juga menjadi penilai. Hasil ini hanya berlaku untuk kasus tersebut. Belum ada validasi manusia independen." : "One written response from the synthetic v18.3 audit was rescored using the v18.4 rubric. The same model wrote and graded it. This result applies to that case alone. Independent human review is pending."}</p>
      <div className="skill-actions">
        <a href={report} className="skill-inline">{id ? "Laporan kasus" : "Case report"} {record.case} ↗</a>
        <a href={hub + "#semantic-grading"} className="skill-inline">{id ? "Cara membaca nilai" : "How scoring works"}</a>
      </div>
    </details>
    <RoutingScore lang={lang} skill={skill}/>
    <Feedback lang={lang} skill={skill}/>
  </section>;
}
