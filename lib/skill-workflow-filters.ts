import { type Lang } from "@/lib/i18n";

type Filter = { id: string; label: Record<Lang, string>; skills: string[] };

// These are example workflows. A host still determines actual tool access and permissions.
export const TOOL_EXAMPLES: Filter[] = [
  { id: "files", label: { id: "Berkas", en: "Files" }, skills: ["codebase-memory", "software-testing", "document-intelligence", "academic-writing", "technical-docs-and-adr", "mcp-workspace", "skill-security-audit"] },
  { id: "browser", label: { id: "Browser", en: "Browser" }, skills: ["mcp-workspace", "web-ui-design", "ui-component-motion", "software-testing", "accessibility-engineering", "application-security"] },
  { id: "phone", label: { id: "Ponsel", en: "Phone" }, skills: ["mcp-workspace", "android-compose", "ios-development", "software-testing", "accessibility-engineering"] },
  { id: "mcp", label: { id: "MCP", en: "MCP" }, skills: ["mcp-workspace", "mcp-server-development", "hermes-agent", "ai-llm-engineering", "application-security"] },
];

export const ACTION_EXAMPLES: Filter[] = [
  { id: "review", label: { id: "Pemeriksaan", en: "Review" }, skills: ["deep-research-council", "research-data-analysis", "application-security", "skill-security-audit", "software-testing", "agent-evaluation-observability", "accessibility-engineering", "platform-migration", "document-intelligence"] },
  { id: "change", label: { id: "Perubahan state", en: "State changes" }, skills: ["mcp-workspace", "software-testing", "project-scaffolding", "android-compose", "ios-development", "desktop-development", "mcp-server-development", "database-and-storage", "ui-component-motion", "release-engineering", "infrastructure-iac"] },
];
