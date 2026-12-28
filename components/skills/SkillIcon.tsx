import {
  Telescope, PanelsTopLeft, FlaskConical, ShieldCheck, Workflow, ChartNoAxesCombined, GraduationCap, Feather, BrainCircuit, ClipboardList, MousePointerClick, Clapperboard, Smartphone, Blocks, ArrowLeftRight, Database, Server, Bug, Network, BookOpen, Cloud, Rocket, Gauge, Siren, FileLock2, NotebookTabs, Bot, Puzzle, Activity, Zap, TabletSmartphone, Monitor, Accessibility, ScanText, ChartPie, Languages, History, type LucideIcon,
} from "lucide-react";
import { catalog, type SkillId } from "./catalog";

const icons = {
  "deep-research-council": Telescope,
  "web-ui-design": PanelsTopLeft,
  "software-testing": FlaskConical,
  "application-security": ShieldCheck,
  "mcp-workspace": Workflow,
  "research-data-analysis": ChartNoAxesCombined,
  "academic-writing": GraduationCap,
  "natural-writing": Feather,
  "ai-llm-engineering": BrainCircuit,
  "product-discovery-and-specs": ClipboardList,
  "ui-component-motion": MousePointerClick,
  "ai-video-production": Clapperboard,
  "android-compose": Smartphone,
  "project-scaffolding": Blocks,
  "platform-migration": ArrowLeftRight,
  "database-and-storage": Database,
  "api-backend-architecture": Server,
  "debugging-and-observability": Bug,
  "mcp-server-development": Network,
  "technical-docs-and-adr": BookOpen,
  "infrastructure-iac": Cloud,
  "release-engineering": Rocket,
  "performance-and-cost-engineering": Gauge,
  "incident-response-and-forensics": Siren,
  "skill-security-audit": FileLock2,
  "codebase-memory": NotebookTabs,
  "hermes-agent": Bot,
  "skill-development-and-evaluation": Puzzle,
  "agent-evaluation-observability": Activity,
  "token-efficiency": Zap,
  "ios-development": TabletSmartphone,
  "desktop-development": Monitor,
  "accessibility-engineering": Accessibility,
  "document-intelligence": ScanText,
  "business-intelligence": ChartPie,
  "localization-engineering": Languages,
  "usage-limit-recovery": History,
} satisfies Record<SkillId, LucideIcon>;

export function SkillIcon({ id }: { id: string }) {
  const skill = catalog.find(item => item.id === id);
  if (!skill) return null;
  const Icon = icons[skill.id];
  return <span className="skill-symbol" data-group={skill.group} aria-hidden="true"><Icon size={23} strokeWidth={1.85} /></span>;
}
