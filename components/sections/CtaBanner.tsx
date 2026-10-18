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
  image = "/media/2022/03/37a760f7-b038-4876-9134-b2f265242654.webp",
  primary = { label: "Book on WhatsApp", href: whatsapp() },
  secondary = { label: "View timetable", href: "/timetables-and-yoga-schedule/" },
}: Props) {
  return (
    <section className="relative isolate min-h-0 overflow-hidden bg-ink text-white">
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
      <div className="container-x py-8 md:py-10 [@media(max-height:740px)]:py-5">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10 [@media(max-height:740px)]:gap-4">
          <div className="min-w-0 max-w-4xl">
            <h2 className="display text-[clamp(1.9rem,min(1.1rem+2.6vw,7svh),3.4rem)] text-white">
              {title} <strong>{emphasis}</strong>
            </h2>
            {text && <p className="mt-3 max-w-xl text-[17px] text-white/80 [@media(max-height:740px)]:hidden">{text}</p>}
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0 lg:justify-end">
            <Button href={primary.href} variant="light">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="outline-light">
                {secondary.label}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
