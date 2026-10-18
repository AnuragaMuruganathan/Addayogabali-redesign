"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { HeroTitle } from "@/components/sections/HeroTitle";
import { whatsapp } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const paths = [
  {
    label: "Group classes",
    note: "Daily schedule · all levels",
    href: "/timetables-and-yoga-schedule/",
    image: "/media/2024/04/img-1842.webp",
  },
  {
    label: "Private class",
    note: "Studio or your villa",
    href: whatsapp("Hi ADDA Yoga! I'd like to book a private class."),
    image: "/media/2025/11/ym-private-square.webp",
  },
  {
    label: "Events",
    note: "Sound, cacao & full moon",
    href: "/events-and-workshops/",
    image: "/media/2025/07/mconverter-eu-hero-fire-ceremony-web.webp",
  },
];

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-hero-img]", {
          yPercent: 12,
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-copy]", {
          yPercent: -14,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.from("[data-hero-fade]", { opacity: 0, y: 20, duration: 1, ease: "power3.out", delay: 0.7, stagger: 0.1 });
        gsap.from("[data-hero-tile]", { opacity: 0, y: 40, duration: 1, ease: "power3.out", delay: 0.9, stagger: 0.08 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <div data-hero-img className="absolute inset-0 -z-10 origin-top">
        <Image
          src="/media/2025/11/unnamed-1.webp"
          alt="Students reaching up in a class at the ADDA Yoga studio in Canggu"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(40,42,44,0.6)_0%,rgba(40,42,44,0.15)_30%,rgba(40,42,44,0.55)_70%,rgba(40,42,44,0.92)_100%),linear-gradient(90deg,rgba(40,42,44,0.55)_0%,rgba(40,42,44,0)_60%)]" />

      <div data-hero-copy className="container-x flex flex-1 flex-col justify-end pb-10 pt-36 md:pb-14">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <HeroTitle
            text="Movement united with"
            emphasis="breath, meditation & sound"
            className="text-[clamp(2.6rem,1.2rem+5.2vw,6.4rem)] md:col-span-9"
          />
          <p data-hero-fade className="max-w-sm text-[17px] leading-relaxed text-white/85 md:col-span-3 md:justify-self-end">
            Your yoga community in Canggu, Bali. Move, breathe, and just be yourself.
          </p>
        </div>
      </div>

      <nav aria-label="Start here" className="border-t border-white/15 bg-ink/45 backdrop-blur-md">
        <ul className="container-x grid md:grid-cols-3">
          {paths.map((p, i) => {
            const external = p.href.startsWith("http");
            return (
              <li key={p.label} data-hero-tile className={i > 0 ? "border-t border-white/15 md:border-l md:border-t-0" : ""}>
                <Link
                  href={p.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group -mx-4 flex items-center gap-4 px-4 py-4 transition-colors duration-300 hover:bg-white hover:text-ink md:mx-0 md:px-6 md:py-6 ${i === 0 ? "md:-ml-6" : ""}`}
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full md:size-16">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-110"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold uppercase tracking-[0.14em]">{p.label}</span>
                    <span className="mt-1 block text-[14px] text-white/70 transition-colors group-hover:text-text">{p.note}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
