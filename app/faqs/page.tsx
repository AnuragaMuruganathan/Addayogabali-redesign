import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { getItem } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "FAQs | ADDA Yoga Canggu, Bali",
  description: "Answers about classes, booking, passes, payment and what to bring to ADDA Yoga Canggu.",
  alternates: { canonical: "/faqs/" },
};

export default function FaqsPage() {
  const sources = ["faqs", "pricing-and-membership", "studio-etiquettes"].map(getItem);
  const seen = new Set<string>();
  const items = sources
    .flatMap((s) => s?.faqs ?? [])
    .filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHero
        title="Frequently asked"
        emphasis="questions"
        intro="Can't find your answer? Message us — we're happy to help."
        image="/media/2025/03/whatsapp-image-2025-03-11-at-21-31-19-3d0b970f.webp"
        cta={[{ label: "Ask on WhatsApp", href: whatsapp("Hi ADDA Yoga! I have a question.") }]}
      />
      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              Everything you <strong>need to know</strong>
            </h2>
          </Reveal>
          <FaqAccordion items={items} columns={2} />
        </div>
      </section>
      <CtaBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
