import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContentSections } from "@/components/sections/ContentSections";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CardLink } from "@/components/sections/CardLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Link from "next/link";
import { displayTitle, events, getItem, heroImage, imagesFor, metaDescription, splitEmphasis, tidy } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return events().map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return {};
  return {
    title: item.seoTitle || item.title,
    description: metaDescription(item) || undefined,
    alternates: { canonical: `/events/${slug}/` },
    openGraph: { images: [heroImage(item)] },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const raw = getItem(slug);
  if (!raw || raw.kind !== "event") notFound();
  const item = tidy(raw);
  const hero = heroImage(item);
  const title = displayTitle(item);
  const [lead, emph] = splitEmphasis(title);
  const msg = `Hi ADDA Yoga! I'd like to join: ${title}`;
  const others = events().filter((e) => e.slug !== slug && e.image).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: title,
    description: metaDescription(item),
    image: hero,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "ADDA Yoga Bali", address: "Jl. Kayu Manis, Canggu, Bali 80351" },
    organizer: { "@type": "Organization", name: "ADDA Yoga Bali", url: "https://addayogabali.com" },
  };

  return (
    <>
      <PageHero
        title={lead}
        emphasis={emph}
        intro={item.intro}
        image={hero}
        cta={[
          { label: "Reserve your spot", href: whatsapp(msg) },
          { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
        ]}
      />

      <section className="bg-charcoal text-white">
        <ul className="container-x grid gap-5 py-7 sm:grid-cols-3">
          {[
            { icon: MapPin, t: "ADDA Yoga, Canggu", d: "Or privately at your villa" },
            { icon: CalendarDays, t: "See the timetable", d: "Dates shown in Bali time (WITA)", href: "/timetables-and-yoga-schedule/" },
            { icon: Users, t: "All levels welcome", d: "No experience needed" },
          ].map(({ icon: Icon, t, d, href }) => (
            <li key={t} className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20">
                <Icon aria-hidden className="size-[18px]" />
              </span>
              <span>
                {href ? (
                  <Link
                    href={href}
                    className="block text-[14.5px] font-semibold underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {t}
                  </Link>
                ) : (
                  <span className="block text-[14.5px] font-semibold">{t}</span>
                )}
                <span className="block text-[13px] text-white/65">{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ContentSections sections={item.sections} gallery={imagesFor(item, hero)} hero={hero} />

      <FaqSection items={item.faqs} tone="white" />

      {others.length === 3 && (
        <section className="section bg-mist">
          <div className="container-x">
            <Reveal className="mb-7">
              <h2 className="h-section">
                More <strong>events</strong>
              </h2>
            </Reveal>
            <RevealGroup className="grid gap-4 md:grid-cols-3">
              {others.map((e) => (
                <RevealItem key={e.slug}>
                  <CardLink href={`/events/${e.slug}/`} title={displayTitle(e)} image={e.image} ratio="aspect-[4/3]" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBanner title="Save your" emphasis="spot" text="Spaces are limited — message us to reserve." primary={{ label: "Reserve on WhatsApp", href: whatsapp(msg) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
