import { PageHero } from "@/components/sections/PageHero";
import { CardLink } from "@/components/sections/CardLink";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Statement } from "@/components/sections/Blocks";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cleanTitle, events, getItem } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Events & Workshops in Canggu, Bali | ADDA Yoga",
  description:
    "Sound healing, breathwork, cacao ceremonies, Kundalini activation, kirtan, ecstatic dance and full moon rituals — weekly at ADDA Yoga Canggu.",
  alternates: { canonical: "/events-and-workshops/" },
};

/** Pages that live at the root but read as events. */
const extraSlugs = [
  "best-kirtan-events-in-bali-a-guide-to-adda-yoga-canggu",
  "best-sacred-cacao-ceremony-in-bali-cacao-ceremonies-canggu",
  "sound-healing-workshop-bali-learn-about-singing-bowls",
];

export default function EventsPage() {
  const list = events().filter((e) => e.image);
  const extras = extraSlugs.map(getItem).filter((i) => i?.image);
  const all = [
    ...list.map((e) => ({ href: `/events/${e.slug}/`, title: cleanTitle(e.title), image: e.image })),
    ...extras.map((e) => ({ href: `/${e!.slug}/`, title: cleanTitle(e!.title), image: e!.image })),
  ];
  // keep every row full on a 3-column grid by widening one or two cards
  const rem = all.length % 3;
  const wide = new Set(rem === 2 ? [0] : rem === 1 ? [0, 3] : []);

  return (
    <>
      <PageHero
        title="Events &"
        emphasis="workshops"
        intro="Weekly gatherings for locals and travellers — sound, breath, dance, cacao and full moon rituals."
        image="/media/2025/07/mconverter-eu-hero-fire-ceremony-web.webp"
        cta={[
          { label: "See the schedule", href: "/timetables-and-yoga-schedule/" },
          { label: "Host a private event", href: whatsapp("Hi ADDA Yoga! I'd like to host a private event.") },
        ]}
      />

      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Upcoming &amp; <strong>weekly</strong>
            </h2>
            <p className="text-[16px] md:col-span-5 md:text-right">Spaces are limited — booking strongly recommended.</p>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {all.map((e, i) => (
              <RevealItem key={e.href} className={wide.has(i) ? "lg:col-span-2" : undefined}>
                <CardLink href={e.href} title={e.title} image={e.image} ratio={wide.has(i) ? "aspect-[4/5] lg:aspect-auto lg:h-full" : undefined} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Statement note={<Button href="/venue-for-hire/" variant="outline-light">Venue for hire</Button>}>
        Come meet, expand and <strong className="font-semibold">share the love</strong> in our community hub.
      </Statement>

      <CtaBanner title="Bring the ceremony" emphasis="to you" text="Sound healing, cacao, fire and water ceremonies — at your villa." primary={{ label: "Plan a private event", href: "/private-yoga-bali/" }} />
    </>
  );
}
