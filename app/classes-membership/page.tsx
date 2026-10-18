import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ClassTabs } from "@/components/sections/ClassTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { classGroups, guidelines, levels } from "@/lib/classes";

export const metadata = {
  title: "Yoga Classes in Canggu — Class Styles & Levels | ADDA Yoga Bali",
  description:
    "Vinyasa, Power, Hatha, Yin, Restorative, Kundalini, breathwork and more. Find the right class and level at ADDA Yoga, Canggu.",
  alternates: { canonical: "/classes-membership/" },
};

export default function ClassesPage() {
  const total = classGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <PageHero
        title="Our"
        emphasis="classes"
        intro={`${total} class styles across every level — from sunrise flows to sunset stretches.`}
        image="/media/2025/03/4849bdd0-8068-49ad-88d0-b185e792c818-1024x768-1.webp"
        cta={[
          { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
          { label: "Pricing", href: "/pricing-and-membership/" },
        ]}
      />

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              Choose your <strong>level</strong>
            </h2>
          </Reveal>
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {levels.map((l, i) => (
              <RevealItem key={l.t} className="flex flex-col rounded-md bg-mist p-7 md:p-8">
                <div className="flex gap-1.5" aria-hidden>
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={`h-1.5 w-8 rounded-full ${k <= i ? "bg-charcoal" : "bg-line"}`} />
                  ))}
                </div>
                <h3 className="mt-6 text-[22px] font-light uppercase tracking-[0.04em] text-ink">{l.t}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed">{l.d}</p>
                <Link href={l.href} className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-[13px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent-deep">
                  {l.cta} <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              Class <strong>styles</strong>
            </h2>
          </Reveal>
          <ClassTabs groups={classGroups} />
        </div>
      </section>

      <section className="section bg-charcoal">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section text-white">
              Your practice, <strong>our priority</strong>
            </h2>
          </Reveal>
          <RevealGroup className="grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {guidelines.map((g, i) => (
              <RevealItem key={g.t} className="bg-charcoal p-7 text-white/75">
                <span aria-hidden className="text-[13px] font-semibold text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[17px] font-semibold text-white">{g.t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed">
                  {g.d}
                  {i === 3 && (
                    <>
                      {" "}
                      <Link href="/studio-etiquettes/" className="text-white underline underline-offset-4">
                        Read the etiquette
                      </Link>
                    </>
                  )}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner title="Find your" emphasis="mat" text="Drop in for a class — cash or card at reception." />
    </>
  );
}
