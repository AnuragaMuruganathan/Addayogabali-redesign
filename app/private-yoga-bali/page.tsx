import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Steps } from "@/components/sections/Steps";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Mosaic } from "@/components/sections/Mosaic";
import { benefits } from "@/components/home/HomeSections";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getItem } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Private Yoga Bali | Private Yoga Teacher at Your Villa — ADDA Yoga",
  description:
    "Private yoga, breathwork, meditation, pilates and ceremonies at your villa anywhere in Bali or in our Canggu studio. Certified teachers, all gear included.",
  alternates: { canonical: "/private-yoga-bali/" },
};

const classes = [
  { t: "Yoga — all styles", d: "Vinyasa, Hatha, Kundalini, Acro, Power, Yin, Aerial, Ashtanga.", img: "/media/2025/11/private-yoga-bali-pdf-10.webp", href: "/1-1-private-yoga-bali-personalised-yoga-instructor/", cls: "col-span-2 md:row-span-2" },
  { t: "Breathwork", d: "Pranayama and modern breath techniques.", img: "/media/2026/05/embodied-breath-academy-karina-kalilah-breathwork-bali-1667.webp", href: "/private-breathwork-canggu/", cls: "" },
  { t: "Meditation", d: "Guided stillness at your villa.", img: "/media/2025/03/image-3.webp", href: "/private-meditation-in-bali-teacher-to-your-villa/", cls: "" },
  { t: "Pilates", d: "Precision, posture, power.", img: "/media/2024/07/ahmet-kurt-pmqkbauci6e-unsplash.webp", href: "/group-private-pilates-classes-in-canggu-bali-private-pilates-canggu/", cls: "" },
  { t: "Aqua Yoga", d: "Heal, renew and rejuvenate in your pool.", img: "/media/2026/08/image5-3.webp", href: "/private-aqua-yoga-in-bali-experience-bliss-in-your-pool/", cls: "" },
];

const events = [
  { t: "Sound Healing", href: "/private-sound-healing-canggu-transformative-vibrational-therapy/" },
  { t: "Floating Sound Healing", href: "/floating-sound-healing-bali-private-floating-sound-bath-adda-yoga-bali/" },
  { t: "Kundalini Activation", href: "/private-kundalini-activation-in-bali/" },
  { t: "Cacao Ceremony", href: "/private-cacao-ceremonies-bali-in-your-place/" },
  { t: "Fire Ceremony", href: "/fire-ceremonies-balinese-sacred-blessing/" },
  { t: "Melukat Water Blessing", href: "/water-purification-ceremony-bali/" },
  { t: "Reiki Healing", href: "/reiki-healing-in-bali-private-sessions-with-experienced-reiki-master/" },
  { t: "Qigong & Tai Chi", href: "/best-tai-chi-and-qigong-classes-in-bali-canggu/" },
];

const terms = [
  { t: "50% deposit", d: "Confirms your booking. Non-refundable, but dates can be moved freely." },
  { t: "Balance in cash", d: "Paid to your teacher on the day. Deposit via PayPal (5% fee)." },
  { t: "48-hour changes", d: "Adjust the group size up to 48 hours before class." },
  { t: "Within 5 km of Canggu", d: "Standard rates. Further away? Ask us for a quote." },
];

export default function PrivateYogaPage() {
  const item = getItem("private-yoga-bali");
  const ask = whatsapp("Hi ADDA Yoga! Could you send me your private class rates?");

  return (
    <>
      <PageHero
        title="Private yoga,"
        emphasis="anywhere in Bali"
        intro="A certified teacher at your villa or in our Canggu studio — mats, blocks and gear included."
        image="/media/2026/08/shrine20250826-7-m1w1mm.webp"
        cta={[
          { label: "Ask for our rates", href: ask },
          { label: "Meet the teachers", href: "/our-yoga-teachers-in-bali/" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Personalised <strong>wellness</strong>
            </h2>
            <p className="text-[16px] md:col-span-5">One-to-one or groups of up to 80, tailored to your goals.</p>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-3 md:h-[640px] md:grid-cols-4 md:grid-rows-2 md:gap-4">
            {classes.map((c, i) => (
              <RevealItem key={c.t} className={`${c.cls} min-h-[220px] md:min-h-0`}>
                <Link href={c.href} className="group relative block h-full overflow-hidden rounded-md bg-charcoal">
                  <Image src={c.img} alt="" fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-6">
                    <h3 className="text-[17px] font-normal uppercase leading-tight tracking-[0.05em] text-white sm:text-[22px]">{c.t}</h3>
                    <p className="mt-1 hidden text-[14px] text-white/80 sm:block">{c.d}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-5">
            <h2 className="h-section">
              Private events &amp; <strong>ceremonies</strong>
            </h2>
            <p className="lede mt-5">Unforgettable gatherings for birthdays, retreats, couples and teams.</p>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-md bg-line sm:grid-cols-2">
              {events.map((e) => (
                <li key={e.t} className="bg-white">
                  <Link href={e.href} className="group flex items-center justify-between gap-3 px-5 py-4 text-[15px] font-semibold text-ink hover:bg-sand">
                    {e.t}
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="md:col-span-7">
            <Mosaic
              images={[
                "/media/2025/03/image-35.webp",
                "/media/2025/03/image-30.webp",
                "/media/2026/08/sco-2039-original.webp",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-4">
            <h2 className="h-section">
              Why go <strong>private</strong>
            </h2>
          </Reveal>
          <RevealGroup className="border-t border-line md:col-span-8">
            {benefits.map((b, i) => (
              <RevealItem key={b.t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5 md:grid-cols-[4rem_1fr_1.3fr] md:items-center">
                <span aria-hidden className="text-[13px] font-semibold text-slate">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-semibold text-ink">{b.t}</h3>
                <p className="col-start-2 text-[15px] md:col-start-auto">{b.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-charcoal">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section text-white">
              How it <strong>works</strong>
            </h2>
          </Reveal>
          <Steps dark />
          <RevealGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {terms.map((t) => (
              <RevealItem key={t.t} className="flex gap-3 rounded-md border border-white/10 p-5 text-white/70">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-white" />
                <p className="text-[14px] leading-relaxed">
                  <strong className="block font-semibold text-white">{t.t}</strong>
                  {t.d}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <FaqSection items={item?.faqs ?? []} tone="white" />

      <CtaBanner
        title="Your teacher,"
        emphasis="at your door"
        text="Tell us your date, place and group size — we’ll take care of everything else."
        primary={{ label: "Ask for our rates", href: ask }}
        secondary={{ label: "Pricing for classes", href: "/pricing-and-membership/" }}
      />
    </>
  );
}
