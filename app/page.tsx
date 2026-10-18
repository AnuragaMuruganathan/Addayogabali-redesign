import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { BookingStrip, HomeAbout, HomeEvents, HomePrivate, HomeServices, HomeStyles } from "@/components/home/HomeSections";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CardLink } from "@/components/sections/CardLink";
import { FaqSection } from "@/components/sections/FaqSection";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cleanTitle, formatDate, posts } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "ADDA Yoga Bali — Yoga Studio in Canggu | Classes, Private Yoga & Events",
  description:
    "Yoga, meditation, breathwork and sound healing in Canggu, Bali. 40+ weekly classes, private yoga at your villa, events and Yoga Alliance teacher training.",
  alternates: { canonical: "/" },
};

const faqs = [
  {
    q: "Where is the studio?",
    a: (
      <>
        Jl. Kayu Manis, Canggu.{" "}
        <a className="font-semibold text-ink underline underline-offset-4" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>{" "}
        or message us on WhatsApp if you get lost.
      </>
    ),
  },
  {
    q: "Which style of yoga should I choose?",
    a: (
      <>
        Browse our{" "}
        <Link href="/classes-membership/" className="font-semibold text-ink underline underline-offset-4">
          class styles
        </Link>{" "}
        or ask a teacher at the desk — the best way to know is to try.
      </>
    ),
  },
  {
    q: "I’m a beginner. Can I join any class?",
    a: "Start with a few beginner classes to build the foundations. We don’t recommend Power Vinyasa for your first sessions.",
  },
  {
    q: "Is Power Vinyasa very intense?",
    a: "It’s challenging, but suits most people who are fit and injury-free. Our teachers never push — rest whenever you need.",
  },
  {
    q: "I have a light knee pain. Should I come?",
    a: "Your health comes first. If in doubt, rest and see a doctor. If you join, always tell your teacher about any injury.",
  },
];

export default function HomePage() {
  // Home shows practice-focused posts; party and villa-rental SEO articles stay in the journal archive.
  const offBrand = /bachelor|bachelorette|bucks|hen party|party|rental|for sale/i;
  const journal = posts()
    .filter((p) => p.image && !offBrand.test(p.title))
    .slice(0, 3);

  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeServices />
      <BookingStrip />
      <HomeEvents />
      <HomePrivate />

      <HomeStyles />

      <section className="section bg-sand">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              What our students <strong>say</strong>
            </h2>
          </Reveal>
          <Testimonials />
        </div>
      </section>

      <CtaBanner />

      {journal.length > 0 && (
        <section className="section bg-white">
          <div className="container-x">
            <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5">
              <h2 className="h-section">
                From the <strong>journal</strong>
              </h2>
              <Button href="/blog-page/" variant="outline">
                All articles
              </Button>
            </Reveal>
            <RevealGroup className="grid gap-4 md:grid-cols-3">
              {journal.map((p) => (
                <RevealItem key={p.slug}>
                  <CardLink href={`/${p.slug}/`} title={cleanTitle(p.title)} image={p.image} meta={formatDate(p.date)} ratio="aspect-[4/3]" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <FaqSection items={faqs} title="Got questions?" emphasis="We’ve got answers" />
    </>
  );
}
