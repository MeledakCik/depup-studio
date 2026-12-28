import { type Lang } from "@/lib/i18n";
import routing from "@/lib/routing-benchmark.json";
import mcp from "@/lib/mcp-http-benchmark.json";

export function RoutingAndMcpEvidence({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const percent = (n: number) => n.toLocaleString(id ? "id-ID" : "en-US", { style: "percent", maximumFractionDigits: 1 });
  return <section aria-labelledby="routing-evidence-title">
    <h3 className="skill-subheading" id="routing-evidence-title">{id ? "Routing dan MCP" : "Routing and MCP"}</h3>
    <div className="skill-tiers">
      <article><strong>{id ? "Routing beberapa skill" : "Multi-skill routing"}</strong>
        <p>{routing.exact}/{routing.graded} {id ? "cocok penuh" : "exact matches"}</p>
        <p>{id ? "Presisi" : "Precision"} {percent(routing.micro_precision)} · Recall {percent(routing.micro_recall)}</p>
        <p>{id ? "24 prompt, dua pengulangan. Dua label perlu ditinjau." : "24 prompts, two repetitions. Two labels need review."}</p>
        <a className="skill-reference" href="https://github.com/MeledakCik/skill-ai-deepresearch/tree/main/evals/skill-routing/multi">{id ? "Tinjau hasil" : "Review results"}</a>
      </article>
      <article><strong>{id ? "MCP HTTP lokal" : "Local MCP HTTP"}</strong>
        <p>{mcp.pairings.filter(p => p.pass).length}/{mcp.pairings.length} {id ? "pasangan lulus" : "pairings passed"}</p>
        <p>{id ? "Python dan TypeScript, token sintetis, pembatalan klien dan tanda terima." : "Python and TypeScript, synthetic tokens, client cancellation and receipts."}</p>
        <p>{id ? "Penerbitan dan refresh OAuth diuji terpisah." : "OAuth issuance and refresh require separate tests."}</p>
        <a className="skill-reference" href="https://github.com/MeledakCik/skill-ai-deepresearch/tree/main/evals/mcp-interop">{id ? "Lihat matriks" : "View matrix"}</a>
      </article>
    </div>
  </section>;
}
