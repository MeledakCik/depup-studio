"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { TOOL_EXAMPLES, ACTION_EXAMPLES } from "@/lib/skill-workflow-filters";

type SkillEntry = {
  id: string;
  name: string;
  descriptions: Record<Lang, string>;
};

type SkillGroup = {
  title: string;
  skills: SkillEntry[];
};

type Labels = {
  search: string;
  filter: string;
  all: string;
  count: string;
  empty: string;
};

const searchTerms: Record<string, string> = {
  "mcp-workspace": "computer use phone use desktop control mobile control otomasi workflow automation",
  "ai-llm-engineering": "brain ai agent planning reasoning knowledge graph perencanaan agen",
  "codebase-memory": "knowledge graph memory memori proyek",
  "mcp-server-development": "mcp model context protocol sdk oauth authorization",
  "application-security": "security keamanan threat modeling",
  "skill-security-audit": "security keamanan skill audit",
  "software-testing": "software testing pengujian unit integration browser mobile",
  "database-and-storage": "data warehouse warehouse gudang data etl backfill",
  "business-intelligence": "data warehouse kpi analytics dashboard",
  "research-data-analysis": "simulation simulasi optimization optimasi statistics",
  "agent-evaluation-observability": "benchmark paired evaluation latency cost evaluasi agen",
};

const focusGroups = [
  { id: "review", label: { id: "Audit dan review", en: "Audit and review" }, skills: ["application-security", "skill-security-audit", "accessibility-engineering", "agent-evaluation-observability", "software-testing", "technical-docs-and-adr"] },
  { id: "operate", label: { id: "Operasi komputer dan ponsel", en: "Computer and phone operations" }, skills: ["mcp-workspace", "codebase-memory", "hermes-agent", "software-testing"] },
  { id: "agents", label: { id: "Agen dan MCP", en: "Agents and MCP" }, skills: ["ai-llm-engineering", "mcp-server-development", "mcp-workspace", "agent-evaluation-observability", "token-efficiency", "application-security"] },
  { id: "research", label: { id: "Riset dan data", en: "Research and data" }, skills: ["deep-research-council", "research-data-analysis", "academic-writing", "database-and-storage", "business-intelligence", "document-intelligence"] },
  { id: "build", label: { id: "Bangun dan uji", en: "Build and test" }, skills: ["software-testing", "project-scaffolding", "android-compose", "ios-development", "desktop-development", "api-backend-architecture", "web-ui-design", "ui-component-motion"] },
];

export function SkillCatalog({
  catalog,
  groups,
  lang,
  labels,
  detailIds = [],
}: {
  catalog: SkillGroup[];
  groups: string[][];
  lang: Lang;
  labels: Labels;
  detailIds?: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [focus, setFocus] = useState("all");
  const [tool, setTool] = useState("all");
  const [action, setAction] = useState("all");
  const normalizedQuery = query.trim().toLocaleLowerCase(lang === "id" ? "id-ID" : "en-US");

  const filteredGroups = useMemo(() => catalog.map((group, index) => {
    const title = groups[index]?.[0] ?? group.title;
    const description = groups[index]?.[1] ?? "";
    const skills = group.skills.filter((skill) => {
      const categoryMatches = selectedGroup === "all" || selectedGroup === String(index);
      const focusMatches = focus === "all" || focusGroups.find(group => group.id === focus)?.skills.includes(skill.id);
      const toolMatches = tool === "all" || TOOL_EXAMPLES.find(group => group.id === tool)?.skills.includes(skill.id);
      const actionMatches = action === "all" || ACTION_EXAMPLES.find(group => group.id === action)?.skills.includes(skill.id);
      const searchable = `${skill.name} ${skill.id} ${skill.descriptions[lang]} ${title} ${description} ${searchTerms[skill.id] ?? ""}`.toLocaleLowerCase(lang === "id" ? "id-ID" : "en-US");
      return categoryMatches && focusMatches && toolMatches && actionMatches && (!normalizedQuery || normalizedQuery.split(/\s+/).every(term => searchable.includes(term)));
    });
    return { title, description, skills };
  }).filter((group) => group.skills.length > 0), [catalog, groups, lang, normalizedQuery, selectedGroup, focus, tool, action]);

  const resultCount = filteredGroups.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <div className="skill-catalog">
      <div className="skill-catalog-tools" role="search">
        <label htmlFor="skill-catalog-search">
          <span>{labels.search}</span>
          <input
            id="skill-catalog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
        </label>
        <label htmlFor="skill-catalog-filter">
          <span>{labels.filter}</span>
          <select id="skill-catalog-filter" value={selectedGroup} onChange={(event) => setSelectedGroup(event.target.value)}>
            <option value="all">{labels.all}</option>
            {groups.map(([title], index) => <option key={`${title}-${index}`} value={String(index)}>{title}</option>)}
          </select>
        </label>
        <label htmlFor="skill-catalog-focus">
          <span>{lang === "id" ? "Contoh alur" : "Example workflow"}</span>
          <select id="skill-catalog-focus" value={focus} onChange={event => setFocus(event.target.value)}>
            <option value="all">{labels.all}</option>
            {focusGroups.map(group => <option key={group.id} value={group.id}>{group.label[lang]}</option>)}
          </select>
        </label>
        <label htmlFor="skill-catalog-tool">
          <span>{lang === "id" ? "Contoh alat" : "Example tool"}</span>
          <select id="skill-catalog-tool" value={tool} onChange={event => setTool(event.target.value)}>
            <option value="all">{labels.all}</option>
            {TOOL_EXAMPLES.map(group => <option key={group.id} value={group.id}>{group.label[lang]}</option>)}
          </select>
        </label>
        <label htmlFor="skill-catalog-action">
          <span>{lang === "id" ? "Contoh tindakan" : "Example action"}</span>
          <select id="skill-catalog-action" value={action} onChange={event => setAction(event.target.value)}>
            <option value="all">{labels.all}</option>
            {ACTION_EXAMPLES.map(group => <option key={group.id} value={group.id}>{group.label[lang]}</option>)}
          </select>
        </label>
      </div>
      <p className="skill-catalog-count" aria-live="polite">{labels.count.replace("{count}", String(resultCount))}</p>
      {resultCount === 0 ? (
        <p className="skill-catalog-empty" role="status">{labels.empty}</p>
      ) : filteredGroups.map(({ title, description, skills }) => (
        <div className="skill-group" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul>{skills.map(({ name, id, descriptions }) => {
            const content = (
              <>
                <span className="skill-name"><strong>{name}</strong><code>{id}</code></span>
                <span>{descriptions[lang]}</span>
              </>
            );
            const detailed = detailIds.includes(id);
            return (
              <li key={id}>
                {detailed ? (
                  <Link href={localePath(`/skills/${id}`, lang)}>
                    {content}
                    <ArrowRight size={14} aria-hidden />
                  </Link>
                ) : (
                  <a href={`https://github.com/MeledakCik/skill-ai-deepresearch/tree/main/skills/${id}`} target="_blank" rel="noopener noreferrer">
                    {content}
                    <ArrowUpRight size={14} aria-hidden />
                  </a>
                )}
              </li>
            );
          })}</ul>
        </div>
      ))}
    </div>
  );
}
