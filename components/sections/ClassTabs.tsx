"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ClassGroup } from "@/lib/classes";

export function ClassTabs({ groups }: { groups: ClassGroup[] }) {
  const [active, setActive] = useState(groups[0].key);
  const group = groups.find((g) => g.key === active) ?? groups[0];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = groups.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(groups[next].key);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Class categories" className="no-scrollbar relative -mx-4 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:px-0">
        {groups.map((g, i) => (
          <button
            key={g.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${g.key}`}
            aria-selected={active === g.key}
            aria-controls={active === g.key ? `panel-${g.key}` : undefined}
            tabIndex={active === g.key ? 0 : -1}
            onClick={() => setActive(g.key)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={clsx(
              "min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors",
              active === g.key ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-charcoal",
            )}
          >
            {g.label} <span aria-hidden className="ml-1 opacity-60">{g.items.length}</span>
            <span className="sr-only"> ({g.items.length} classes)</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={group.key}
          role="tabpanel"
          id={`panel-${group.key}`}
          aria-labelledby={`tab-${group.key}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid gap-4 lg:grid-cols-12"
        >
          <div className="relative min-h-[280px] overflow-hidden rounded-md lg:col-span-4">
            <Image src={group.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            <p className="absolute bottom-6 left-6 text-[26px] font-light uppercase leading-tight tracking-[0.04em] text-white">
              {group.label}
            </p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-md bg-line sm:grid-cols-2 lg:col-span-8">
            {group.items.map((c, i) => {
              const odd = group.items.length % 2 === 1 && i === group.items.length - 1;
              const body = (
                <>
                  <h3 className="flex items-start justify-between gap-3 text-[16.5px] font-semibold text-ink">
                    {c.t}
                    {c.href && <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-slate" />}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-snug">{c.d}</p>
                </>
              );
              return (
                <li key={c.t} className={clsx("bg-white", odd && "sm:col-span-2")}>
                  {c.href ? (
                    <Link href={c.href} className="block h-full p-6 transition-colors hover:bg-mist focus-visible:outline-offset-[-3px]">
                      {body}
                    </Link>
                  ) : (
                    <div className="h-full p-6">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
