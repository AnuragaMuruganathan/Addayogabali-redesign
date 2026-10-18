import { BookOpen, Brain, Flower2, Leaf, Sparkles, Wind } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Pillars, SplitIntro, Statement } from "@/components/sections/Blocks";
import { Mosaic } from "@/components/sections/Mosaic";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsapp } from "@/lib/site";

export const metadata = {
  title: "About ADDA Yoga — Yoga Studio in Canggu, Bali",
  description:
    "A 100 m² shala of light and sound in Canggu, rooted in the Krishnamacharya and Iyengar lineages and open to every level.",
  alternates: { canonical: "/about/" },
};

const practice = [
  { icon: Leaf, t: "Mindfulness", d: "Live in the present — aware and engaged with what is." },
  { icon: Brain, t: "Meditation", d: "A clear mind and a calm, steady heart." },
  { icon: Flower2, t: "Asana", d: "Train the body for the union of mind, body and soul." },
  { icon: Wind, t: "Pranayama & Breathwork", d: "Master the breath — the bridge between body and mind." },
  { icon: BookOpen, t: "Yoga Philosophy", d: "Understand the discipline behind the practice." },
  { icon: Sparkles, t: "Spirituality & Growth", d: "Find your purpose and embrace your higher self." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Where ancient lineage meets"
        emphasis="modern spirit"
        intro="A 100 m² shala of light and sound in a peaceful pocket of Canggu — for a deep, pure practice."
        image="/media/2022/03/e9a8071e-dfcf-4884-8db7-9ff49d53b1bc.webp"
        cta={[
          { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
          { label: "Book on WhatsApp", href: whatsapp() },
        ]}
      />

      <SplitIntro title="The sacred" emphasis="bridge" image="/media/2025/11/unnamed-3.webp" alt="Headstand practice in the ADDA shala">
        <p>
          Rooted in the lineages of <strong className="text-ink">Sri Krishnamacharya</strong> and{" "}
          <strong className="text-ink">B.K.S. Iyengar</strong> — precision, safety and structure come first.
        </p>
        <p>We bridge these ancient techniques with contemporary insight, so the science of yoga feels accessible today.</p>
      </SplitIntro>

      <Pillars title="Our core" emphasis="practice" items={practice} />

      <Statement
        note={
          <>
            Guided by the wisdom of Ramana Maharshi, Ram Dass and Patanjali — and a premium sound system that lifts every session.
          </>
        }
      >
        Without <strong className="font-semibold">pranayama, mudras and bandhas</strong>, you have yet to feel the true power of yoga.
      </Statement>

      <SplitIntro title="A devotion to" emphasis="your growth" image="/media/2026/02/fitflowyoga-teacher-training.webp" flip tone="mist">
        <p>ADDA was born from genuine care for student development — skill over certificates.</p>
        <p>Whether you come for one class or our teacher training, we believe in your potential.</p>
        <div className="flex flex-wrap gap-3 pt-3">
          <Button href="/yoga-teacher-training-bali/">Teacher training</Button>
          <Button href="/our-yoga-teachers-in-bali/" variant="outline">
            Meet the teachers
          </Button>
        </div>
      </SplitIntro>

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              Life at the <strong>shala</strong>
            </h2>
          </Reveal>
          <Mosaic
            images={[
              "/media/2026/01/crop-page-11.webp",
              "/media/2026/01/crop-page-12.webp",
              "/media/2025/07/adda-yoga-canggu-3.webp",
              "/media/2025/03/image-7.webp",
              "/media/2025/11/private-yoga-bali-pdf-10.webp",
            ]}
            alts={[
              "A teacher guiding students through a forward fold in the shala",
              "Students in a standing balance during class",
              "A group seated on their mats in the rooftop shala",
              "Students in downward dog on the lawn",
              "A group meditating outdoors at a private class",
            ]}
          />
        </div>
      </section>

      <CtaBanner title="Join our" emphasis="community" text="More than a student — part of a high-vibration family, starting from within." />
    </>
  );
}
