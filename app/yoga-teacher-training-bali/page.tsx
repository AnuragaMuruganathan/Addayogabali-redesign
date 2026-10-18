import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SplitIntro, Statement } from "@/components/sections/Blocks";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getItem } from "@/lib/content";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "Yoga Teacher Training Bali — 200 & 300 Hour YTT | ADDA Yoga",
  description:
    "Yoga Alliance certified 200 and 300 hour teacher training in Bali, specialised in pranayama — tradition and modern teaching in one path.",
  alternates: { canonical: "/yoga-teacher-training-bali/" },
};

const gaps = [
  { t: "Real skills, not just certificates", d: "We check what you can actually teach, and tailor the path to your goals." },
  { t: "Pranayama in depth", d: "Few trainings teach breathwork properly. It is our speciality." },
  { t: "A bridge between worlds", d: "Traditional science, made usable in a modern class." },
  { t: "More than asana", d: "Not five hours of postures a day — the complete practice." },
  { t: "Mudras, bandhas, pranayama", d: "Without them you are not a yoga teacher yet." },
  { t: "Anatomy you will use", d: "The essentials for class — not theory you'll never apply." },
];

const programs = [
  {
    t: "200 Hour",
    s: "Foundation YTT",
    d: "Pranayama, breathwork and yoga — the complete base to teach with confidence.",
    href: "/200-hour-yoga-teacher-training-bali/",
    img: "/media/2026/02/fitflowyoga-teacher-training.webp",
  },
  {
    t: "300 Hour",
    s: "Advanced YTT",
    d: "Deepen your practice and teaching methodology to an advanced level.",
    href: "/300-hour-yoga-teacher-training-bali/",
    img: "/media/2026/02/1000-1749021509.webp",
  },
];

export default function YttPage() {
  const item = getItem("yoga-teacher-training-bali");
  return (
    <>
      <PageHero
        title="Yoga teacher"
        emphasis="training Bali"
        intro="Ancient lineage, modern methodology — specialised in pranayama breathwork. Yoga Alliance certified."
        image="/media/2026/02/p1530717-1440x1080.webp"
        cta={[
          { label: "200 hour YTT", href: "/200-hour-yoga-teacher-training-bali/" },
          { label: "Ask a question", href: whatsapp("Hi ADDA Yoga! I'd like to know more about your teacher training.") },
        ]}
      />

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Choose your <strong>program</strong>
            </h2>
            <div className="flex items-center gap-4 md:col-span-5 md:justify-end">
              <Image src="/media/2026/02/rys-200.webp" alt="Registered Yoga School RYS 200 — Yoga Alliance" width={72} height={72} className="size-16 object-contain" />
              <p className="max-w-[16rem] text-[14px]">Registered Yoga School with Yoga Alliance.</p>
            </div>
          </Reveal>
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {programs.map((p) => (
              <RevealItem key={p.t}>
                <Link href={p.href} className="group relative block aspect-[4/3] overflow-hidden rounded-md bg-charcoal md:aspect-[16/11]">
                  <Image src={p.img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-85 transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7 text-white md:p-9">
                    <div>
                      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/70">{p.s}</p>
                      <h3 className="mt-2 text-[clamp(2rem,1.4rem+2vw,3.2rem)] font-light uppercase leading-none text-white">{p.t}</h3>
                      <p className="mt-3 max-w-sm text-[15px] text-white/80">{p.d}</p>
                    </div>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45">
                      <ArrowUpRight aria-hidden className="size-5" />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-7 grid gap-5 md:grid-cols-12 md:items-end">
            <h2 className="h-section md:col-span-7">
              Why we built <strong>our school</strong>
            </h2>
            <p className="text-[16px] md:col-span-5 md:text-right">What our director found missing in trainings across Australia, India and Bali.</p>
          </Reveal>
          <RevealGroup className="grid gap-px overflow-hidden rounded-md bg-line sm:grid-cols-2 lg:grid-cols-3">
            {gaps.map((g, i) => (
              <RevealItem key={g.t} className="bg-white p-7 md:p-8">
                <span className="text-[13px] font-semibold text-slate">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[18px] font-semibold text-ink">{g.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{g.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <SplitIntro title="The lego" emphasis="method" image="/media/2026/01/crop-page-12.webp">
        <p>A daily email primes your practice a month before you arrive.</p>
        <p>On site, we teach 2–3 elements a day, each building on the last — 60–70 elements per subject, from Vinyasa and Ashtanga to Yin.</p>
        <p>You participate actively and are tested rigorously. No spectators.</p>
      </SplitIntro>

      <Statement note="Become a Dharma warrior — shining positive energy through your lifestyle and teaching.">
        Becoming a teacher is a mission: to make this world <strong className="font-semibold">a better place.</strong>
      </Statement>

      <FaqSection items={item?.faqs ?? []} tone="white" />
      <CtaBanner title="Start your" emphasis="training" text="Small groups, high standards — ask us about the next dates." primary={{ label: "Ask on WhatsApp", href: whatsapp("Hi ADDA Yoga! When is your next teacher training?") }} secondary={{ label: "200 hour details", href: "/200-hour-yoga-teacher-training-bali/" }} />
    </>
  );
}
