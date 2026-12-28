import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { localePath, type Lang } from "@/lib/i18n";
import { SkillNavigation } from "./SkillGuides";

export function SkillHeader({ lang, path = "/skills" }: { lang: Lang; path?: string }) {
  const detail = path !== "/skills";
  const hub = localePath("/skills", lang);
  return (
    <header className="skill-header skill-chrome">
      <div className="skill-width">
        <div className="skill-brand">
          <Link href="/"><b aria-hidden="true">D</b> Depup Studio</Link>
          <span aria-hidden="true">/</span><a href={detail ? hub + "#catalog" : "#overview"}>AI Skills</a>
        </div>
        <SkillNavigation lang={lang} hub={detail ? hub : ""} />
        <div className="skill-utilities">
          <a href="https://github.com/MeledakCik/skill-ai-deepresearch" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <LanguageSwitch lang={lang} path={path} />
        </div>
      </div>
    </header>
  );
}
