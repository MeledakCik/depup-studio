import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guides/GuidePage";
import { GUIDES, getGuide } from "@/lib/guides";
import { articleMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return articleMetadata({
    title: guide.title.id,
    description: guide.description.id,
    path: `/guides/${guide.slug}`,
    lang: "id",
    published: guide.published,
    modified: guide.updated,
    section: guide.category.id,
    image: { path: guide.image, alt: guide.imageAlt.id },
    keywords: guide.keywords.id,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return <GuidePage guide={guide} lang="id" />;
}
