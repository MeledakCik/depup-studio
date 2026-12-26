import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SkillDetailPage } from "@/components/skills/SkillDetailPage";
import { SKILL_DETAILS, getSkillDetail } from "@/lib/skills";
import { articleMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return SKILL_DETAILS.map((skill) => ({ slug: skill.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillDetail(slug);
  if (!skill) return {};

  return articleMetadata({
    title: `${skill.name} — AI Skill`,
    description: skill.summary.en,
    path: `/skills/${skill.id}`,
    lang: "en",
    published: "2026-12-26",
    modified: "2026-12-26",
    section: skill.group.en,
    keywords: [skill.name, skill.id, "AI skill", "AI agent skill", "Depup Studio"],
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = getSkillDetail(slug);
  if (!skill) notFound();

  return <SkillDetailPage skill={skill} lang="en" />;
}
