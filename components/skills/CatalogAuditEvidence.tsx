import { type Lang } from "@/lib/i18n";
import audit from "@/lib/catalog-audit.json";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";

export function CatalogAuditEvidence({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const { decisions, routing, written } = audit;
  return <section aria-labelledby="catalog-audit-title">
    <h3 id="catalog-audit-title" className="skill-subheading">{id ? "Audit seluruh katalog v18.3" : "Catalog-wide audit v18.3"}</h3>
    <div className="skill-tiers">
      <article><strong>{id ? "Keputusan per skill" : "Decisions per skill"}</strong>
        <p>{id ? "Tanpa skill" : "Without skill"} {decisions.modes.base.correct}/{decisions.cases}</p>
        <p>{id ? "Dengan skill" : "With skill"} {decisions.modes.skill.correct}/{decisions.cases}</p>
        <p>{id ? "Satu pilihan ganda sintetis per skill." : "One synthetic multiple-choice decision per skill."}</p>
      </article>
      <article><strong>{id ? "Regresi routing" : "Routing regression"}</strong>
        <p>{routing.correct}/{routing.cases} {id ? "cocok" : "matched"}</p>
        <p>{id ? "Satu run dengan deskripsi katalog dan empat kasus batas CLI." : "One run with catalog descriptions and four CLI boundary cases."}</p>
      </article>
      <article><strong>{id ? "Jawaban tertulis" : "Written answers"}</strong>
        <p>{id ? "Tanpa skill" : "Without skill"} {written.modes.base.passed}/{written.cases}</p>
        <p>{id ? "Dengan skill" : "With skill"} {written.modes.skill.passed}/{written.cases}</p>
        <p>{id ? "Pencocokan kata melewatkan beberapa jawaban relevan." : "Keyword scores miss some relevant answers."}</p>
      </article>
      <article><strong>CLI–MCP</strong>
        <p>{id ? "Lab lokal memeriksa izin, revisi dan tanda terima." : "The local lab checks approval, revisions and receipts."}</p>
        <a className="skill-reference" href={repo + "/tree/main/evals/cli-mcp"}>{id ? "Buka lab" : "Open lab"}</a>
        <a className="skill-reference" href="https://github.com/HKUDS/CLI-Anything">{id ? "Referensi CLI-Anything" : "CLI-Anything reference"}</a>
      </article>
    </div>
    <p>{id ? "Kasus kurasi dan regresi belum membuktikan peningkatan umum atau kemampuan eksekusi tugas nyata." : "Curated decisions and regression cases do not establish general improvements or real task execution ability."}</p>
    <a className="skill-reference" href={repo + "/blob/main/docs/catalog-audit-v18.3.0.md"}>{id ? "Baca hasil dan batas audit" : "Read audit results and limitations"}</a>
  </section>;
}
