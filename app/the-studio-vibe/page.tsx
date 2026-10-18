import { BookOpen, Brain, Flower2, Wind } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Pillars, SplitIntro, Statement } from "@/components/sections/Blocks";
import { Mosaic } from "@/components/sections/Mosaic";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getItem, imagesFor } from "@/lib/content";

export const metadata = {
  title: "The Studio Vibe — Inner Power Yoga Studio in Canggu | ADDA Yoga",
  description: "A peaceful 100 m² shala in Canggu honouring asana, pranayama, meditation and philosophy — with sound that lifts the room.",
  alternates: { canonical: "/the-studio-vibe/" },
};

const pillars = [
  { icon: Flower2, t: "Asana", d: "Strength, alignment and flow." },
  { icon: Wind, t: "Pranayama", d: "The life-force of the practice." },
  { icon: Brain, t: "Meditation", d: "Stillness and self-inquiry." },
  { icon: BookOpen, t: "Philosophy", d: "The timeless wisdom behind it all." },
];

export default function StudioVibePage() {
  const item = getItem("the-studio-vibe");
  const extra = item ? imagesFor(item) : [];
  const gallery = [
    "/media/2025/03/image-7.webp",
    "/media/2026/01/crop-page-12.webp",
    "/media/2025/03/4849bdd0-8068-49ad-88d0-b185e792c818-1024x768-1.webp",
    "/media/2026/01/crop-page-11.webp",
    "/media/2025/07/adda-yoga-canggu-3.webp",
    ...extra,
  ];

  return (
    <>
      <PageHero
        title="Rooted in tradition, inspired by"
        emphasis="presence"
        intro="A sanctuary in Canggu — as grounded in knowledge as it is uplifting in spirit."
        image="/media/2025/12/page-05-img-01.webp"
        cta={[
          { label: "View classes", href: "/classes-membership/" },
          { label: "Timetable", href: "/timetables-and-yoga-schedule/" },
        ]}
      />

      <SplitIntro title="Inner power yoga," emphasis="in Canggu" image="/media/2025/07/image-processing20250429-14-v533ex-1-1.webp" alt="An evening ceremony by candlelight in the rooftop shala">
        <p>A 100 m² shala in a peaceful corner of Canggu, designed for a truly complete practice.</p>
        <p>Modern-traditional at heart: the rigour of Krishnamacharya and Iyengar, made for today.</p>
        <div className="pt-3">
          <Button href="/about/" variant="outline">
            Our philosophy
          </Button>
        </div>
      </SplitIntro>

      <Pillars title="Four" emphasis="pillars" items={pillars} cols={4} />

      <Statement note="Our premium sound system carries high-vibrational music through the room — an immersive sonic container.">
        You don&apos;t just attend a class here. <strong className="font-semibold">You vibrate higher.</strong>
      </Statement>

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mb-7">
            <h2 className="h-section">
              Inside the <strong>shala</strong>
            </h2>
          </Reveal>
          <Mosaic images={gallery} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
