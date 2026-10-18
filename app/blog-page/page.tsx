import { PageHero } from "@/components/sections/PageHero";
import { JournalGrid } from "@/components/sections/JournalGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { cleanTitle, formatDate, posts } from "@/lib/content";

export const metadata = {
  title: "Journal — Yoga, Wellness & Bali Guides | ADDA Yoga",
  description: "Articles on yoga, breathwork, sound healing, wellness and life in Bali from the ADDA Yoga team.",
  alternates: { canonical: "/blog-page/" },
};

export default function JournalPage() {
  const list = posts().map((p) => ({
    href: `/${p.slug}/`,
    title: cleanTitle(p.title),
    image: p.image,
    date: formatDate(p.date),
    topic: topicOf(p.slug),
  }));
  return (
    <>
      <PageHero
        title="Insights from"
        emphasis="our journal"
        intro={`${list.length} articles on yoga, breath, sound and life in Bali.`}
        image="/media/2025/12/page-08-img-01.webp"
        cta={[{ label: "Latest article", href: list[0]?.href ?? "/" }]}
      />
      <h2 className="sr-only">Articles</h2>
      <JournalGrid posts={list} />
      <CtaBanner />
    </>
  );
}

function topicOf(slug: string) {
  if (/sound|bowl|nidra/.test(slug)) return "Sound";
  if (/breath|pranayama/.test(slug)) return "Breath";
  if (/pilates/.test(slug)) return "Pilates";
  if (/meditat|reiki|heal|chakra|cacao|ceremon|kundalini|spirit/.test(slug)) return "Healing";
  if (/yoga|asana|vinyasa|ashtanga|hatha|yin/.test(slug)) return "Yoga";
  return "Bali life";
}
