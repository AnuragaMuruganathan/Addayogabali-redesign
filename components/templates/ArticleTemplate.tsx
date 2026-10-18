import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedGrid } from "@/components/sections/RelatedGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { displayTitle, formatDate, heroImage, imagesFor, related, splitEmphasis, splitLabel, type Item } from "@/lib/content";

/** Journal posts and legal pages: readable column with a sticky aside. */
export function ArticleTemplate({ item, legal = false }: { item: Item; legal?: boolean }) {
  const hero = heroImage(item);
  const [lead, emph] = splitEmphasis(displayTitle(item));
  const inline = imagesFor(item, hero).filter((s) => !item.sections.some((x) => x.image === s));
  let k = 0;

  return (
    <>
      <PageHero
        title={lead}
        emphasis={emph}
        intro={legal ? undefined : item.intro}
        image={legal ? undefined : hero}
        cta={legal ? [] : undefined}
        meta={
          !legal && item.date ? (
            <p className="mt-4 text-[13px] font-medium uppercase tracking-[0.14em] text-white/60">{formatDate(item.date)}</p>
          ) : undefined
        }
      />

      <section className="bg-white">
        <div className="container-x section grid gap-10 md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="md:sticky md:top-[calc(var(--header-h)+24px)]">
              <Link
                href={legal ? "/" : "/blog-page/"}
                className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent-deep"
              >
                <ArrowLeft aria-hidden className="size-4" /> {legal ? "Home" : "Journal"}
              </Link>
              {item.sections.length > 2 && (
                <nav aria-label="On this page" className="mt-8 hidden border-l border-line md:block">
                  <ul className="space-y-2.5 text-[14px]">
                    {item.sections
                      .filter((s) => s.heading)
                      .map((s, i) => (
                        <li key={i}>
                          <a href={`#s-${i}`} className="-ml-px block border-l border-transparent pl-4 text-text hover:border-ink hover:text-ink">
                            {s.heading}
                          </a>
                        </li>
                      ))}
                  </ul>
                </nav>
              )}
            </div>
          </aside>

          <article className="max-w-[46rem] md:col-span-9">
            {item.sections.map((s, i) => {
              const img = s.image ?? (i % 2 === 1 ? inline[k++] : undefined);
              return (
                <Reveal key={i} id={`s-${i}`} className="scroll-mt-28 border-b border-line py-8 first:pt-0 last:border-0">
                  {s.heading && <h2 className="text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-semibold leading-tight text-ink">{s.heading}</h2>}
                  {s.text && <p className="mt-3 text-[16.5px] leading-[1.75]">{s.text}</p>}
                  {s.bullets.length > 0 && (
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {s.bullets.map((b) => {
                        const [label, rest] = splitLabel(b);
                        return (
                          <li key={b} className="flex gap-3 rounded-md bg-mist p-4 text-[15px] leading-snug">
                            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-slate" />
                            <span>
                              {label ? (
                                <>
                                  <strong className="font-semibold text-ink">{label}</strong> — {rest}
                                </>
                              ) : (
                                b
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {img && !legal && (
                    <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-md">
                      <Image src={img} alt="" fill sizes="(min-width: 768px) 46rem, 100vw" className="object-cover" />
                    </div>
                  )}
                </Reveal>
              );
            })}
          </article>
        </div>
      </section>

      <FaqSection items={item.faqs} />
      {!legal && <RelatedGrid items={related(item)} title="Keep" emphasis="reading" />}
      {!legal && <CtaBanner />}
    </>
  );
}
