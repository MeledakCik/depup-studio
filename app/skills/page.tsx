import { SkillsDocs, skillsMetadata } from "@/components/skills/SkillsDocs";

export const metadata = skillsMetadata("id");

export default function Page() {
  return <SkillsDocs lang="id" />;
}
