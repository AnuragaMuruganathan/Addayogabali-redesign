import Image from "next/image";
import clsx from "clsx";
import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Mosaic } from "@/components/sections/Mosaic";
import { img, type Section } from "@/lib/content";

type Block =
  | { type: "split"; section: Section; image: string; flip: boolean }
  | { type: "grid"; sections: Section[] };

/**
 * Lays imported sections out densely: sections with imagery become alternating
 * split rows, text-only runs are packed into card grids with no empty cells.
 */
export function ContentSections({
  sections,
  gallery = [],
  hero,
  mosaic = true,
}: {
  sections: Section[];
  gallery?: string[];
  hero?: string;
  mosaic?: boolean;
}) {
  const used = new Set([hero, ...sections.map((s) => s.image)]);
  const pool = gallery.filter((g) => !used.has(g));
  const blocks: Block[] = [];
  let run: Section[] = [];
  let flip = false;
  const flushRun = () => {
    if (run.length) blocks.push({ type: "grid", sections: run });
    run = [];
  };
  const shown = new Set<string>(hero ? [hero] : []);
  for (const s of sections) {
    const rich = s.text.length > 80 || s.bullets.length >= 3;
    const own = s.image && !shown.has(s.image) ? s.image : undefined;
    const image = s.heading && rich ? (own ?? pool.shift()) : undefined;
    if (image) {
      shown.add(image);
      flushRun();
      blocks.push({ type: "split", section: s, image, flip });
      flip = !flip;
    } else {
      run.push(s);
    }
  }
  flushRun();
  const tail = blocks.length % 2 ? "mist" : "white";

  return (
    <>
      {blocks.map((b, i) =>
        b.type === "split" ? (
          <SplitRow key={i} section={b.section} image={b.image} flip={b.flip} tone={i % 2 ? "mist" : "white"} />
        ) : (
          <CardGrid key={i} sections={b.sections} tone={i % 2 ? "mist" : "white"} />
        ),
      )}
      {mosaic && pool.length >= 3 && (
        <section className={tail === "white" ? "bg-white" : "bg-mist"}>
          <div className="container-x py-10 md:py-14">
            <Mosaic images={pool} />
          </div>
        </section>
      )}
    </>
  );
}

function Bullets({ items, dark }: { items: string[]; dark?: boolean }) {
  if (!items.length) return null;
  return (
    <ul className="mt-5 grid gap-2.5">
      {items.map((b) => {
        const [lead, rest] = b.split(" — ");
        return (
          <li key={b} className="flex gap-3 text-[15px] leading-snug">
            <Check aria-hidden className={clsx("mt-0.5 size-4 shrink-0", dark ? "text-white/70" : "text-slate")} />
            <span>
              {rest ? (
                <>
                  <strong className="font-semibold text-ink">{lead}</strong> — {rest}
                </>
              ) : (
                b
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function SplitRow({ section, image, flip, tone }: { section: Section; image: string; flip: boolean; tone: "white" | "mist" }) {
  const meta = img(image);
  // Portrait posters often carry text: show them whole instead of cropping.
  const portrait = !!meta && meta.h > meta.w * 1.05;
  return (
    <section className={clsx(tone === "white" ? "bg-white" : "bg-mist")}>
      <div className="container-x grid items-center gap-8 py-10 md:grid-cols-12 md:gap-12 md:py-14">
        {portrait && meta ? (
          <Reveal className={clsx("md:col-span-5", flip && "md:order-2")}>
            <Image
              src={image}
              alt={section.heading}
              width={meta.w}
              height={meta.h}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="mx-auto max-h-[520px] w-auto rounded-md object-contain"
            />
          </Reveal>
        ) : (
          <Reveal className={clsx("relative aspect-[4/3] self-stretch overflow-hidden rounded-md md:col-span-6 md:aspect-auto md:min-h-[380px]", flip && "md:order-2")}>
            <Image src={image} alt={section.heading} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        )}
        <Reveal delay={0.08} className={clsx("flex flex-col justify-center", portrait ? "md:col-span-7" : "md:col-span-6")}>
          {section.heading && <h2 className="h-section text-[clamp(1.6rem,1.1rem+1.8vw,2.6rem)]">{section.heading}</h2>}
          {section.text && <p className="lede mt-4">{section.text}</p>}
          <Bullets items={section.bullets} />
        </Reveal>
      </div>
    </section>
  );
}

/** Column span on a 6-col grid so every row is completely filled. */
function spanFor(i: number, n: number) {
  if (n === 1) return "md:col-span-6";
  if (n === 2 || n === 4) return "md:col-span-3";
  const rem = n % 3;
  const lastRowStart = n - rem;
  if (rem === 0 || i < lastRowStart) return "md:col-span-2";
  return rem === 1 ? "md:col-span-6" : "md:col-span-3";
}

function CardGrid({ sections, tone }: { sections: Section[]; tone: "white" | "mist" }) {
  const n = sections.length;
  return (
    <section className={clsx(tone === "white" ? "bg-white" : "bg-mist")}>
      <RevealGroup className="container-x grid gap-4 py-10 md:grid-cols-6 md:py-14">
        {sections.map((s, i) => (
          <RevealItem
            key={i}
            className={clsx(
              "flex flex-col rounded-md p-7 md:p-9",
              tone === "white" ? "bg-mist" : "bg-white",
              spanFor(i, n),
              n === 1 && "md:grid md:grid-cols-12 md:gap-10",
            )}
          >
            {s.heading && (
              <h3 className={clsx("text-[20px] font-semibold leading-snug text-ink", n === 1 && "md:col-span-5 md:text-[28px] md:font-light md:uppercase")}>
                {s.heading}
              </h3>
            )}
            <div className={clsx(n === 1 && "md:col-span-7")}>
              {s.text && <p className="mt-3 text-[15px] leading-relaxed">{s.text}</p>}
              <Bullets items={s.bullets} />
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
