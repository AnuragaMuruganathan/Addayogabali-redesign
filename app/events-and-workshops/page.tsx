import { PageHero } from "@/components/sections/PageHero";
import { CardLink } from "@/components/sections/CardLink";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Statement } from "@/components/sections/Blocks";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { displayTitle, events, getItem } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Events & Workshops in Canggu, Bali | ADDA Yoga",
  description:
    "Sound healing, breathwork, cacao ceremonies, Kundalini activation, kirtan, ecstatic dance and full moon rituals — weekly at ADDA Yoga Canggu.",
  alternates: { canonical: "/events-and-workshops/" },
};

/**
 * Card photo and one-line summary per event. The imported featured images were
 * flyers with baked-in text, low-res or off-topic, so each card uses a clean photo.
 */
const cards: Record<string, { image?: string; text: string }> = {
  "full-moon-ceremonies-in-bali-full-moon-bali-2025": {
    image: "/media/2025/03/5d2eda3099e85950a.webp",
    text: "Ritual, intention and meditation under the full moon.",
  },
  "full-moon-sound-healing-in-bali-at-adda-yoga-canggu": {
    image: "/media/2026/02/maxresdefault.webp",
    text: "Bowls and candlelight on the night of the full moon.",
  },
  "somatic-breathwork-and-reiki-events-bali-indonesia": { text: "Release held tension through breath and Reiki." },
  "best-women-circles-events-bali-women-circles-canggu": { text: "Share, listen and reconnect in a held space." },
  "full-moon-meditation-and-yin-yoga-with-candlelights": {
    image: "/media/2025/12/page-08-img-01.webp",
    text: "Slow Yin holds and sound in a candlelit shala.",
  },
  "lights-and-shade-meditation-and-yin-yoga-with-candlelights": {
    image: "/media/2025/07/image-processing20250429-14-v533ex-3.webp",
    text: "Meditation and Yin Yoga by candlelight.",
  },
  "spiritual-events-bali": { image: "/media/2025/03/image-35.webp", text: "Ceremonies and gatherings rooted in Balinese tradition." },
  "ecstatic-dance-bali": { image: "/media/2026/05/8ef273ab-cc93-4cb6-a0ae-965fc2d7ab20.webp", text: "Free movement, no rules, great music." },
  "kundalini-activation-process-bali-kap-events-canggu": { text: "Awaken vital energy through breath, sound and touch." },
  "best-kirtan-events-bali-kirtan-music-in-canggu": { image: "/media/2024/11/kirtanopeningtheheart.webp", text: "Call-and-response chanting with live music." },
  "sound-healing-bali-private-sound-healing-bali-private-sound-bath-bali": {
    image: "/media/2026/05/1400x1700-cover-image-sound-healing-in-the-garden.webp",
    text: "Crystal and Himalayan bowls for deep rest.",
  },
  "breathwork-or-pranayama-bali": { image: "/media/2025/03/how-do-you-feel-after-deep-breathwork.webp", text: "Guided pranayama to calm and energise." },
  "best-cacao-ceremony-in-bali-sacred-experience-in-canggu": {
    image: "/media/2025/07/image-processing20250429-14-v533ex-1-1.webp",
    text: "Ceremonial cacao, intention and guided meditation.",
  },
  "sound-healing-workshop-bali-learn-about-singing-bowls": {
    image: "/media/2025/03/private-sound-healing-session.webp",
    text: "Learn to play singing bowls for yourself and others.",
  },
};

/** A root page that reads as an event (the kirtan and cacao guides duplicate event pages, so they're left out). */
const extraSlugs = ["sound-healing-workshop-bali-learn-about-singing-bowls"];

export default function EventsPage() {
  const toCard = (slug: string, href: string, title: string, image?: string) => ({
    href,
    title,
    image: cards[slug]?.image ?? image,
    text: cards[slug]?.text,
  });
  const all = [
    ...events().map((e) => toCard(e.slug, `/events/${e.slug}/`, displayTitle(e), e.image)),
    ...extraSlugs
      .map(getItem)
      .filter((i) => i !== undefined)
      .map((e) => toCard(e.slug, `/${e.slug}/`, displayTitle(e), e.image)),
  ].filter((c) => c.image);
  // keep every row full on a 3-column grid by widening one or two cards
  const rem = all.length % 3;
  const wide = new Set(rem === 2 ? [0] : rem === 1 ? [0, 4] : []);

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
            <p className="text-[16px] md:col-span-5">Weekly and monthly gatherings. Spaces are limited, so book ahead.</p>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {all.map((e, i) => (
              <RevealItem key={e.href} className={wide.has(i) ? "lg:col-span-2" : undefined}>
                <CardLink
                  href={e.href}
                  title={e.title}
                  image={e.image}
                  text={e.text}
                  ratio={wide.has(i) ? "aspect-[3/2] lg:aspect-auto lg:h-full" : "aspect-[3/2]"}
                />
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
