import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Counter } from "@/components/ui/Counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { teachers } from "@/lib/teachers";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Our Yoga Teachers in Bali | ADDA Yoga Canggu",
  description:
    "Meet ADDA Yoga's certified teachers, sound healers and facilitators — thousands of training hours, in our Canggu studio or at your villa.",
  alternates: { canonical: "/our-yoga-teachers-in-bali/" },
};

const stats = [
  { n: 10, s: "K+", l: "Training hours" },
  { n: 12, s: "", l: "Certified teachers" },
  { n: 8, s: "+", l: "Years avg. experience" },
  { n: 100, s: "%", l: "Internationally certified" },
];

export default function TeachersPage() {
  return (
    <>
      <PageHero
        title="The heart behind"
        emphasis="ADDA Yoga"
        intro="Certified teachers, sound healers and facilitators — from Balinese lineage to modern modalities."
        image="/media/2026/02/p1530717-1440x1080.webp"
        cta={[
          { label: "Book a private class", href: whatsapp("Hi ADDA Yoga! I'd like to book a private class with one of your teachers.") },
          { label: "Timetable", href: "/timetables-and-yoga-schedule/" },
        ]}
      />

      <section className="bg-charcoal text-white">
        <RevealGroup className="container-x grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <RevealItem key={s.l} className={`py-8 md:py-10 ${i % 2 ? "pl-6" : ""} ${i > 0 ? "md:border-l md:border-white/10 md:pl-8" : ""}`}>
              <p className="text-[clamp(2rem,1.4rem+2vw,3rem)] font-light leading-none">
                <Counter to={s.n} suffix={s.s} />
              </p>
              <p className="mt-2 text-[12.5px] font-medium uppercase tracking-[0.14em] text-white/60">{s.l}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Meet the <strong>teachers</strong>
            </h2>
            <p className="text-[16px] md:col-span-5 md:text-right">Every one of them teaches at the studio and at your villa.</p>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {teachers.map((t) => (
              <RevealItem key={t.name}>
                <article className="group h-full overflow-hidden rounded-md bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={t.photo}
                      alt={`${t.name}, ${t.role} teacher at ADDA Yoga`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <p className="text-[14.5px] italic leading-snug text-white">“{t.quote}”</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[18px] font-semibold text-ink">{t.name}</h3>
                    <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-slate">{t.role}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {t.certs.map((c) => (
                        <li key={c} className="rounded-full bg-mist px-3 py-1 text-[12.5px] text-ink">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="Practise with"
        emphasis="our team"
        text="Book a private session and begin your journey in the comfort of your own space."
        primary={{ label: "Book on WhatsApp", href: whatsapp("Hi ADDA Yoga! I'd like to book a private session.") }}
        secondary={{ label: "Private services", href: "/private-yoga-bali/" }}
      />
    </>
  );
}
