import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, CreditCard, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { whatsapp } from "@/lib/site";

/* ------------------------------------------------------------------ About + stats */

export function HomeAbout() {
  return (
    <section className="section bg-mist">
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className="grid grid-cols-[1.6fr_1fr] gap-3 md:col-span-6 md:gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-auto md:min-h-[520px]">
            <Image
              src="/media/2024/04/img-1842.webp"
              alt="Meditation on the open-air rooftop shala at ADDA Yoga"
              fill
              sizes="(min-width: 768px) 32vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-md">
            <Image
              src="/media/2025/11/unnamed-3.webp"
              alt="A teacher spotting a headstand in the shala"
              fill
              sizes="(min-width: 768px) 20vw, 38vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center md:col-span-6">
          <Reveal>
            <h2 className="h-section">
              Welcome to ADDA Yoga <strong>Canggu</strong>
            </h2>
            <p className="lede mt-5">
              Accessible, high-quality yoga for a global community of seekers, health lovers and yogis of every level — in
              an open-air rooftop shala in the heart of Canggu.
            </p>
          </Reveal>
          <RevealGroup className="mt-10 grid grid-cols-3 border-y border-line">
            {[
              { n: 40, s: "+", l: "Weekly classes" },
              { n: 100, s: "K+", l: "Happy students" },
              { n: 5, s: "", l: "Holistic practices" },
            ].map((x, i) => (
              <RevealItem key={x.l} className={i ? "border-l border-line py-6 pl-3 sm:pl-5" : "py-6 pr-3 sm:pr-5"}>
                <p className="text-[clamp(1.6rem,1rem+2vw,2.6rem)] font-light leading-none text-ink">
                  <Counter to={x.n} suffix={x.s} />
                </p>
                <p className="mt-2 text-[13px] font-medium leading-snug text-slate sm:uppercase sm:tracking-[0.12em]">{x.l}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <Button href="/about/">Our story</Button>
            <Button href="/the-studio-vibe/" variant="outline">
              The studio vibe
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Services bento */

const services = [
  {
    t: "Yoga",
    d: "Vinyasa, Hatha, Yin, Power and more — every level welcome.",
    href: "/classes-membership/",
    img: "/media/2025/07/adda-yoga-canggu-3.webp",
    cls: "col-span-2 md:row-span-2",
  },
  {
    t: "Meditation",
    d: "Quiet the mind and return to presence.",
    href: "/meditation/",
    img: "/media/2025/11/private-yoga-bali-pdf-9.webp",
    cls: "",
  },
  {
    t: "Breathwork",
    d: "Release, reset and breathe with intention.",
    href: "/private-breathwork-canggu/",
    img: "/media/2025/03/alo-blog-media-1-2019-05-breathwork1.webp",
    cls: "",
  },
  {
    t: "Sound Healing",
    d: "Bowls and vibration for deep rest.",
    href: "/sound-healing-canggu-bali-adda-yoga-bali/",
    img: "/media/2025/07/48642f3609304be604ae0f3efe95062d.webp",
    cls: "",
  },
  {
    t: "Energy Work",
    d: "Reiki and chakra balancing sessions.",
    href: "/reiki-healing-in-bali-private-sessions-with-experienced-reiki-master/",
    img: "/media/2026/02/reiki-pixabay-0.webp",
    cls: "",
  },
];

export function HomeServices() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
          <h2 className="h-section md:col-span-7">
            Yoga &amp; holistic <strong>wellness</strong>
          </h2>
          <p className="text-[16px] md:col-span-5">
            Classes and events for body, breath and mind — at the studio or at your villa.
          </p>
        </Reveal>
        <RevealGroup className="grid grid-cols-2 gap-3 md:h-[640px] md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {services.map((s, i) => (
            <RevealItem key={s.t} className={`${s.cls} min-h-[220px] md:min-h-0`}>
              <Link href={s.href} className="group relative block h-full overflow-hidden rounded-md bg-charcoal">
                <Image
                  src={s.img}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 via-40% to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white md:p-6">
                  <div>
                    <h3 className="text-[17px] font-normal uppercase leading-tight tracking-[0.06em] text-white sm:text-[22px] md:text-[24px]">{s.t}</h3>
                    <p className="mt-1 hidden max-w-xs text-[14px] leading-snug text-white/85 md:block">
                      {s.d}
                    </p>
                  </div>
                  <span className="hidden size-11 shrink-0 place-items-center rounded-full border border-white/40 transition-colors group-hover:bg-white group-hover:text-ink md:grid">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Booking strip */

export function BookingStrip({ cta = true }: { cta?: boolean }) {
  const items = [
    { icon: Clock, t: "Times shown in WITA", d: "Bali time — Makassar timezone" },
    { icon: CalendarCheck, t: "Book free, pay later", d: "Reserve online, confirm by email" },
    { icon: CreditCard, t: "Cash or card", d: "Payment at reception" },
  ];
  return (
    <section className="bg-charcoal text-white">
      <div className="container-x grid gap-6 py-8 md:grid-cols-12 md:items-center">
        <ul className={`grid gap-5 sm:grid-cols-3 ${cta ? "md:col-span-9" : "md:col-span-12"}`}>
          {items.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20">
                <Icon aria-hidden className="size-[18px]" />
              </span>
              <span>
                <span className="block text-[14.5px] font-semibold">{t}</span>
                <span className="block text-[13px] text-white/65">{d}</span>
              </span>
            </li>
          ))}
        </ul>
        {cta && (
          <div className="md:col-span-3 md:text-right">
            <Button href="/timetables-and-yoga-schedule/" variant="light">
              View timetable
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Events */

const homeEvents = [
  {
    t: "Sound Healing",
    d: "Crystal and Himalayan bowls wash over you for deep rest.",
    img: "/media/2026/02/sound-healing.webp",
    href: "/events/sound-healing-bali-private-sound-healing-bali-private-sound-bath-bali/",
  },
  {
    t: "Breathwork",
    d: "Inhale positivity, exhale negativity — release and reset.",
    img: "/media/2025/03/alo-blog-media-1-2019-05-breathwork1.webp",
    href: "/events/breathwork-or-pranayama-bali/",
  },
  {
    t: "Kundalini Activation",
    d: "Awaken vital energy through movement, breath and sound.",
    img: "/media/2026/02/shrine20250620-14-ffq28h.webp",
    href: "/events/kundalini-activation-process-bali-kap-events-canggu/",
  },
  {
    t: "Cacao Ceremony",
    d: "Open the heart with ceremonial cacao and guided meditation.",
    img: "/media/2025/07/image-processing20250429-14-v533ex-2.webp",
    href: "/events/best-cacao-ceremony-in-bali-sacred-experience-in-canggu/",
  },
];

export function HomeEvents() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <h2 className="h-section">
            Events in <strong>Canggu</strong>
          </h2>
          <Button href="/events-and-workshops/" variant="outline">
            All events
          </Button>
        </Reveal>
      </div>
      <RevealGroup className="no-scrollbar container-x flex snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-4 md:overflow-visible">
        {homeEvents.map((e, i) => (
          <RevealItem key={e.t} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
            <Link href={e.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-charcoal">
                <Image
                  src={e.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 80vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-start gap-4">
                <span className="pt-1 text-[13px] font-semibold text-slate">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[18px] font-semibold uppercase tracking-[0.04em] text-ink">{e.t}</h3>
                  <p className="mt-1 text-[14.5px] leading-snug">{e.d}</p>
                </div>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

/* ------------------------------------------------------------------ Private yoga */

export const benefits = [
  { t: "Personalised focus", d: "Every class is built around your body and goals." },
  { t: "Faster progress", d: "One-to-one feedback and hands-on adjustments." },
  { t: "Injury aware", d: "Work safely with injuries or health conditions." },
  { t: "Your schedule", d: "Practise whenever it suits your day." },
  { t: "Privacy & comfort", d: "A calm, distraction-free space — your villa or ours." },
];

export const privateEvents = ["Sound healing", "Cacao ceremony", "Kundalini activation", "Water purification", "Fire ceremony"];

export function HomePrivate() {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-[calc(var(--header-h)+24px)]">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="/media/2025/03/image-41.webp"
                alt="A private yoga class beside a villa pool in Bali"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>
        <div className="md:col-span-7">
          <Reveal>
            <h2 className="h-section">
              Private yoga, <strong>at your villa</strong>
            </h2>
            <p className="lede mt-5">
              A tailored practice for your goals and body — anywhere in Bali, or in our Canggu studio.
            </p>
          </Reveal>
          <RevealGroup className="mt-8 border-t border-line">
            {benefits.slice(0, 3).map((b, i) => (
              <RevealItem key={b.t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5 md:grid-cols-[4rem_1fr_1.3fr] md:items-center">
                <span aria-hidden className="text-[13px] font-semibold text-slate">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[19px] font-semibold text-ink">{b.t}</h3>
                <p className="col-start-2 text-[15px] md:col-start-auto">{b.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink">Private events, at your place</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {privateEvents.map((e) => (
                <li key={e} className="rounded-full border border-line bg-mist px-4 py-2 text-[14px] text-ink">
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={whatsapp("Hi ADDA Yoga! I'd like to book a private session.")}>Book a private class</Button>
              <Button href="/private-yoga-bali/" variant="outline">
                Private services
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Class styles */

const styles = [
  { t: "Vinyasa & Power", d: "Breath-led flow that builds heat and strength.", href: "/vinyasa-yoga-classes-bali-canggu-and-seminyak/", img: "/media/2025/07/7c387cc7a8994ed1c85a8d7a48801073.webp" },
  { t: "Ashtanga", d: "A set sequence for discipline and focus.", href: "/what-is-ashtanga-yoga-history-definition-and-benefits/", img: "/media/2024/01/ashtanga-yoga.webp" },
  { t: "Yin & Restorative", d: "Long, supported holds to slow everything down.", href: "/yin-yoga-bali/", img: "/media/2026/01/content.webp" },
  { t: "Hatha", d: "Foundational postures held with steady breath.", href: "/hatha-yoga-bali/", img: "/media/2026/01/crop-page-11.webp" },
  { t: "Pranayama", d: "Breathing practices to calm and energise.", href: "/events/breathwork-or-pranayama-bali/", img: "/media/2023/02/ajshjsd.webp" },
  { t: "Meditation", d: "Guided stillness for a clearer mind.", href: "/meditation/", img: "/media/2025/03/xzwzwlgn8yy5xjb1clmo-1.webp" },
];

export function HomeStyles() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
          <h2 className="h-section md:col-span-7">
            Find your <strong>style</strong>
          </h2>
          <p className="text-[16px] md:col-span-5">
            Not sure where to start? Try a beginner class — or ask our teachers at the desk.
          </p>
        </Reveal>
        <RevealGroup className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {styles.map((s) => (
            <RevealItem key={s.t}>
              <Link href={s.href} className="group grid h-full grid-cols-[112px_1fr] items-start gap-5 rounded-md bg-white p-3 pr-5 transition-colors hover:bg-ink hover:text-white">
                <div className="relative aspect-square overflow-hidden rounded">
                  <Image src={s.img} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="pt-2">
                  <h3 className="flex items-center justify-between gap-2 text-[17px] font-semibold text-ink transition-colors group-hover:text-white">
                    {s.t}
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-[14px] leading-snug">{s.d}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
