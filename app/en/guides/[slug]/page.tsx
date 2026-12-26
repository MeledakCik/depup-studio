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
    title: guide.title.en,
    description: guide.description.en,
    path: `/guides/${guide.slug}`,
    lang: "en",
    published: guide.published,
    modified: guide.updated,
    section: guide.category.en,
    image: { path: guide.image, alt: guide.imageAlt.en },
    keywords: guide.keywords.en,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return <GuidePage guide={guide} lang="en" />;
}
