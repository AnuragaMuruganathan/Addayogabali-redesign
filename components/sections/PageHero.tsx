import Image from "next/image";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { HeroTitle } from "@/components/sections/HeroTitle";
import { whatsapp } from "@/lib/site";

type Props = {
  title: string;
  emphasis?: string;
  intro?: string;
  image?: string;
  cta?: { label: string; href: string }[];
  size?: "md" | "lg";
  meta?: React.ReactNode;
};

/**
 * Split editorial hero shared by every inner page: type on a solid ink panel,
 * photo bleeding off the right edge. Stacks image-first on mobile.
 */
export function PageHero({ title, emphasis, intro, image, cta, size = "md", meta }: Props) {
  const ctas = cta ?? [{ label: "Book on WhatsApp", href: whatsapp() }];
  return (
    <section className="@container relative isolate overflow-hidden bg-ink text-white">
      <div
        className={clsx(
          "grid",
          image && "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
          image ? (size === "lg" ? "lg:min-h-[100svh]" : "lg:min-h-[76svh]") : "min-h-[46svh]",
        )}
      >
        {image && (
          <div className="hero-reveal relative h-[50svh] min-h-[320px] overflow-hidden lg:order-2 lg:h-auto">
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="hero-zoom object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,42,44,0.6)_0%,rgba(40,42,44,0)_32%,rgba(40,42,44,0)_55%,rgba(40,42,44,1)_100%)] lg:bg-[linear-gradient(180deg,rgba(40,42,44,0.55)_0%,rgba(40,42,44,0)_28%),linear-gradient(90deg,rgba(40,42,44,0.35)_0%,rgba(40,42,44,0)_30%)]" />
          </div>
        )}

        <div
          className={clsx(
            "hero-gutter relative flex flex-col justify-end pb-12 md:pb-16 lg:justify-center",
            image ? "-mt-16 pt-0 lg:mt-0 lg:pt-[calc(var(--header-h)+3rem)]" : "pt-[calc(var(--header-h)+3rem)]",
          )}
        >
          <HeroTitle
            text={title}
            emphasis={emphasis}
            className={clsx(
              "max-w-[20ch]",
              image ? "text-[clamp(2.4rem,1.3rem+3.6vw,4.9rem)]" : "text-[clamp(2.3rem,1.4rem+4vw,5rem)]",
            )}
          />
          {(intro || meta || ctas.length > 0) && (
            <div className="hero-fade mt-8 border-t border-white/15 pt-7 md:mt-10">
              {intro && <p className="max-w-[34rem] text-[16px] leading-relaxed text-white/80 md:text-[17px]">{intro}</p>}
              {meta}
              {ctas.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {ctas.map((c, i) => (
                    <Button key={c.href + c.label} href={c.href} variant={i === 0 ? "light" : "outline-light"}>
                      {c.label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
