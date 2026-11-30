import { SkillsDocs, skillsMetadata } from "@/components/skills/SkillsDocs";

export const metadata = skillsMetadata("en");

export default function Page() {
  return <SkillsDocs lang="en" />;
}
