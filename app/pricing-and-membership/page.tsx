import { ArrowUpRight, Check } from "lucide-react";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Pricing & Membership | ADDA Yoga Canggu, Bali",
  description:
    "Drop-in from 80,000 IDR, class packs and weekly or monthly unlimited passes at ADDA Yoga Canggu. KITAS and local rates available.",
  alternates: { canonical: "/pricing-and-membership/" },
};

const M = "https://momence.com/ADDA-YOGA/membership/";

type Rate = { label: string; price: string; unit?: string; href: string };
type Plan = { name: string; note: string; rates: Rate[]; featured?: boolean };

const plans: Plan[] = [
  {
    name: "Drop-in",
    note: "One class, any style",
    rates: [
      { label: "Tourist visa", price: "160K", href: `${M}Drop-in---Tourist-Visa---160-000-IDR-/392404` },
      { label: "KITAS / AWAN", price: "110K", href: `${M}Drop-in---Kitas-Visa---110-000-IDR/392366` },
      { label: "Indonesian / local", price: "80K", href: `${M}Drop-in---Indonesian-citizen-or-locals---80-000-IDR-/392405` },
    ],
  },
  {
    name: "Class packs",
    note: "Valid 6 months",
    rates: [
      { label: "6 classes", price: "660K", href: `${M}6-Class-pack-Tourist-visa-%7C-660-000-IDR-/392150` },
      { label: "12 classes", price: "1.3M", href: `${M}12-Class-pack-Tourist-visa-%7C-1-300-000-IDR-/392152` },
    ],
  },
  {
    name: "1 week unlimited",
    note: "7 days of every class",
    rates: [
      { label: "Tourist visa", price: "900K", href: `${M}ONE-WEEK-UNLIMITED-TOURIST-VISA-%7C-900-000-IDR/392409` },
      { label: "KITAS visa", price: "700K", href: `${M}ONE-WEEK-UNLIMITED-KITAS-VISA-%7C-700-000-IDR-/392412` },
    ],
  },
  {
    name: "1 month unlimited",
    note: "Best value for regulars",
    featured: true,
    rates: [
      { label: "Tourist visa", price: "2M", href: `${M}ONE-MONTH-UNLIMITED-TOURIST-VISA-%7C-2-000-000-IDR-/392413` },
      { label: "KITAS visa", price: "1.6M", href: `${M}ONE-MONTH-a-KITAS-VISA-%7C--1-600-000-IDR-/392414` },
    ],
  },
];

const faqs = [
  { q: "When does my pass start?", a: "All passes activate on the day of purchase." },
  { q: "How long are passes valid?", a: "Class packs and memberships are valid for 6 months from purchase." },
  { q: "Do I need to pre-book?", a: "No online pre-booking needed — register at the counter and our crew will book you in." },
  { q: "Can I pay by card?", a: "Yes — card or cash at reception." },
  { q: "Do passes include events?", a: "No. Packs and memberships cover yoga, breath and meditation classes only." },
  { q: "Can I share my pass or get a refund?", a: "Passes are personal and non-transferable. Classes are non-refundable." },
  { q: "What about KITAS rates?", a: "Bring your visa and ID when paying to receive the KITAS discount." },
  { q: "What if I get injured?", a: "Practise within your limits and tell your teacher about any condition. Valid travel insurance is required." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing &"
        emphasis="membership"
        intro="Prices in Indonesian Rupiah. Packs and memberships cover yoga, breath and meditation classes."
        image="/media/2026/01/whatsapp-image-2026-01-25-at-7-45-33-am.webp"
        cta={[
          { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
          { label: "Ask on WhatsApp", href: whatsapp("Hi ADDA Yoga! I have a question about passes.") },
        ]}
      />

      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Choose your <strong>pass</strong>
            </h2>
            <p className="text-[16px] md:col-span-5">All prices in IDR (K = thousand, M = million). Tap a rate to buy online.</p>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <RevealItem
                key={p.name}
                className={clsx("relative flex flex-col rounded-md p-7", p.featured ? "bg-charcoal text-white/75" : "bg-white")}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-accent-deep px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
                    Popular
                  </span>
                )}
                <h3 className={clsx("text-[20px] font-light uppercase leading-tight tracking-[0.04em]", p.featured ? "text-white" : "text-ink")}>
                  {p.name}
                </h3>
                <p className="mt-1 text-[14px]">{p.note}</p>
                <ul className={clsx("mt-6 divide-y border-y", p.featured ? "divide-white/10 border-white/10" : "divide-line border-line")}>
                  {p.rates.map((r) => (
                    <li key={r.label}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-16 items-center justify-between gap-3 py-3"
                        aria-label={`Buy ${p.name}, ${r.label}: ${r.price} IDR (opens Momence)`}
                      >
                        <span className="text-[14px]">{r.label}</span>
                        <span className="flex items-center gap-3">
                          <span className={clsx("text-[26px] font-light leading-none tabular-nums", p.featured ? "text-white" : "text-ink")}>
                            {r.price}
                          </span>
                          <span
                            className={clsx(
                              "grid size-9 place-items-center rounded-full border transition-colors duration-300",
                              p.featured
                                ? "border-white/30 text-white group-hover:bg-white group-hover:text-ink"
                                : "border-line text-ink group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white",
                            )}
                          >
                            <ArrowUpRight aria-hidden className="size-4" />
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-start">
          <Reveal className="md:col-span-6">
            <h2 className="h-section">
              Private <strong>services</strong>
            </h2>
            <p className="lede mt-5">One teacher, your goals, your place — anywhere in Bali.</p>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-6">
            <ul className="grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
              {["Private yoga classes", "Spiritual & energy work", "Private wellness events", "At your villa — 1 to 80 people"].map((t) => (
                <li key={t} className="flex gap-3 border-b border-line pb-3">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-deep" /> {t}
                </li>
              ))}
            </ul>
            <Button href="/private-yoga-bali/" className="mt-7">
              See private rates
            </Button>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs} />
      <CtaBanner title="Start your practice" emphasis="today" />
    </>
  );
}
