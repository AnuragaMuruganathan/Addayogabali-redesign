import { PageHero } from "@/components/sections/PageHero";
import { ContentSections } from "@/components/sections/ContentSections";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Steps } from "@/components/sections/Steps";
import { RelatedGrid } from "@/components/sections/RelatedGrid";
import { Reveal } from "@/components/ui/Reveal";
import { displayTitle, heroImage, imagesFor, related, splitEmphasis, type Item } from "@/lib/content";
import { whatsapp } from "@/lib/site";

const PRIVATE = /private|villa|personal-trainer|concierge|honeymoon|wedding|bachelor|birthday|corporate|retreat-services|in-bali-private/;

/** Default template for service, class-style and location pages. */
export function LandingTemplate({ item, product = false }: { item: Item; product?: boolean }) {
  const hero = heroImage(item);
  const title = displayTitle(item);
  const [lead, emph] = splitEmphasis(title);
  const isPrivate = PRIVATE.test(item.slug);
  const msg = product
    ? `Hi ADDA Yoga! I'm interested in: ${title}`
    : `Hi ADDA Yoga! I'd like to know more about: ${title}`;

  return (
    <>
      <PageHero
        title={lead}
        emphasis={emph}
        intro={item.intro}
        image={hero}
        cta={[
          { label: product ? "Order on WhatsApp" : "Book on WhatsApp", href: whatsapp(msg) },
          product
            ? { label: "Visit the studio", href: "/contact/" }
            : isPrivate
              ? { label: "All private services", href: "/private-yoga-bali/" }
              : { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
        ]}
      />

      <ContentSections sections={item.sections} gallery={imagesFor(item, hero)} hero={hero} />

      {isPrivate && !product && (
        <section className="section bg-charcoal">
          <div className="container-x">
            <Reveal className="mb-7">
              <h2 className="h-section text-white">
                How it <strong>works</strong>
              </h2>
            </Reveal>
            <Steps dark />
          </div>
        </section>
      )}

      <FaqSection items={item.faqs.map((f) => ({ q: f.q, a: f.a }))} tone="white" />

      <RelatedGrid items={related(item)} />

      <CtaBanner
        title={product ? "Visit the studio" : isPrivate ? "Ready when" : "Come and join us"}
        emphasis={product ? "in Canggu" : isPrivate ? "you are" : "in Canggu"}
        text={isPrivate ? "Message us your date, place and group size — we'll take care of the rest." : undefined}
        primary={{ label: product ? "Order on WhatsApp" : "Book on WhatsApp", href: whatsapp(msg) }}
      />
    </>
  );
}
