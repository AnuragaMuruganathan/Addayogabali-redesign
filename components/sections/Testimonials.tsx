"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import clsx from "clsx";

export const testimonials = [
  {
    name: "Wen Lo",
    avatar: "",
    text: "The Rooftop Sunset Gentle Flow was such a beautiful experience — slow, grounding and perfect for unwinding. The teacher's warm, soothing energy made everyone feel at ease.",
  },
  {
    name: "Amy Moran",
    avatar: "/media/2025/06/testimonials-5.webp",
    text: "Sally blended easing into the practice before heating up — warm, directional, with hands-on adjustments. Kind staff and a special mention to the studio pup! Would definitely return.",
  },
  {
    name: "Ruth Burke",
    avatar: "/media/2025/06/testimonials-6.webp",
    text: "Sunset gentle flow followed by the Fire of Peace ceremony. Made holds a beautiful space. I floated out of there — the perfect end to a two-week trip.",
  },
  {
    name: "Caroline Guimarães",
    avatar: "",
    text: "The Sacred Sound Healing and Energy Alignment session was nothing short of incredible. Powerful, resonant — I left feeling realigned, lighter and more connected to myself.",
  },
];

export function Testimonials() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" });
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => api && setIndex(api.selectedScrollSnap()), [api]);
  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <div>
      <div className="overflow-hidden" ref={ref} aria-roledescription="carousel" aria-label="Student reviews">
        <div className="-ml-4 flex">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${testimonials.length}`}
            >
              <div className="flex h-full flex-col justify-between rounded-md bg-white p-7 md:p-8">
                <div>
                  <div className="flex gap-0.5 text-ink" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} aria-hidden className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[16.5px] leading-relaxed text-ink">“{t.text}”</blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-5">
                  {t.avatar ? (
                    <Image src={t.avatar} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
                  ) : (
                    <span className="grid size-11 place-items-center rounded-full bg-mist text-[14px] font-semibold text-ink">
                      {t.name
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                  )}
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{t.name}</span>
                    <span className="block text-[13px] text-slate">Google review</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2" role="tablist" aria-label="Choose review">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Review ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className="grid h-6 cursor-pointer place-items-center"
            >
              <span className={clsx("block h-[2px] rounded-full transition-all duration-500", index === i ? "w-10 bg-ink" : "w-5 bg-ink/25")} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => api?.scrollPrev()}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-charcoal/25 text-ink transition-colors hover:bg-charcoal hover:text-white"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => api?.scrollNext()}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-charcoal/25 text-ink transition-colors hover:bg-charcoal hover:text-white"
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
