import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/templates/LandingTemplate";
import { ArticleTemplate } from "@/components/templates/ArticleTemplate";
import { getItem, heroImage, metaDescription, slugRouteItems, templateFor, tidy, CUSTOM_ROUTES } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return slugRouteItems().map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return {};
  return {
    title: item.seoTitle || item.title,
    // strips WP shortcodes, the glued-in title and trailing "...", keeps <= 160 chars
    description: metaDescription(item) || undefined,
    alternates: { canonical: `/${slug}/` },
    openGraph: { images: [heroImage(item)], type: item.kind === "post" ? "article" : "website" },
  };
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const raw = getItem(slug);
  if (!raw || raw.kind === "event" || CUSTOM_ROUTES.has(slug)) notFound();
  const item = tidy(raw);
  const t = templateFor(item);
  if (t === "article") return <ArticleTemplate item={item} />;
  if (t === "legal") return <ArticleTemplate item={item} legal />;
  return <LandingTemplate item={item} product={t === "product"} />;
}
