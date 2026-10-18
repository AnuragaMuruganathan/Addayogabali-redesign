import Image from "next/image";
import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

/** Heading + short copy beside a photo. */
export function SplitIntro({
  title,
  emphasis,
  children,
  image,
  alt = "",
  flip,
  tone = "white",
}: {
  title: string;
  emphasis?: string;
  children: React.ReactNode;
  image: string;
  alt?: string;
  flip?: boolean;
  tone?: "white" | "mist";
}) {
  return (
    <section className={clsx("section", tone === "white" ? "bg-white" : "bg-mist")}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className={clsx("relative aspect-[4/3] overflow-hidden rounded-md md:col-span-6 md:aspect-auto md:min-h-[460px]", flip && "md:order-2")}>
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col justify-center md:col-span-6">
          <h2 className="h-section">
            {title} {emphasis && <strong>{emphasis}</strong>}
          </h2>
          <div className="mt-5 space-y-4 text-[16.5px] leading-relaxed">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}

/** Even grid of icon cards; `cols` should divide the item count so rows stay full. */
export function Pillars({
  title,
  emphasis,
  items,
  cols = 3,
  tone = "mist",
}: {
  title: string;
  emphasis?: string;
  items: { icon: LucideIcon; t: string; d: string }[];
  cols?: 2 | 3 | 4;
  tone?: "white" | "mist";
}) {
  return (
    <section className={clsx("section", tone === "white" ? "bg-white" : "bg-mist")}>
      <div className="container-x">
        <Reveal className="mb-7">
          <h2 className="h-section">
            {title} {emphasis && <strong>{emphasis}</strong>}
          </h2>
        </Reveal>
        <RevealGroup
          className={clsx(
            "grid gap-px overflow-hidden rounded-md bg-line sm:grid-cols-2",
            cols === 3 && "lg:grid-cols-3",
            cols === 4 && "lg:grid-cols-4",
          )}
        >
          {items.map(({ icon: Icon, t, d }) => (
            <RevealItem key={t} className={clsx("p-7 md:p-8", tone === "white" ? "bg-mist" : "bg-white")}>
              <Icon aria-hidden strokeWidth={1.4} className="size-8 text-charcoal" />
              <h3 className="mt-6 text-[18px] font-semibold text-ink">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{d}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Dark band with one large statement. */
export function Statement({ children, note }: { children: React.ReactNode; note?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Image
        src="/brand/mark-light.png"
        alt=""
        width={520}
        height={465}
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-16 w-[420px] opacity-[0.05]"
      />
      <div className="container-x relative grid gap-8 py-12 md:grid-cols-12 md:py-14">
        <Reveal className="md:col-span-9">
          <p className="text-[clamp(1.6rem,1rem+2.4vw,3rem)] font-light uppercase leading-[1.15] tracking-[0.01em] text-white">
            {children}
          </p>
        </Reveal>
        {note && (
          <Reveal delay={0.1} className="self-end text-[15px] leading-relaxed text-white/70 md:col-span-3">
            {note}
          </Reveal>
        )}
      </div>
    </section>
  );
}
