import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsapp } from "@/lib/site";

type Props = {
  title?: string;
  emphasis?: string;
  text?: string;
  image?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Full-bleed closing call to action with the lotus motif. */
export function CtaBanner({
  title = "Come and join us",
  emphasis = "in Canggu",
  text = "Move, meditate, breathe and just be yourself.",
  image = "/media/2025/12/page-05-img-01.webp",
  primary = { label: "Book on WhatsApp", href: whatsapp() },
  secondary = { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/20" />
      <Image
        src="/media/2025/12/lotus-white-transparent.webp"
        alt=""
        width={520}
        height={330}
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-0 -z-10 w-[300px] opacity-15 md:w-[520px]"
      />
      <div className="container-x grid gap-8 py-12 md:grid-cols-12 md:items-end md:py-16">
        <Reveal className="md:col-span-8">
          <h2 className="display text-[clamp(2.2rem,1.3rem+3.8vw,4.6rem)] text-white">
            {title} <strong>{emphasis}</strong>
          </h2>
          {text && <p className="mt-5 max-w-lg text-[17px] text-white/80">{text}</p>}
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
          <Button href={primary.href} variant="light">
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="outline-light">
              {secondary.label}
            </Button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
