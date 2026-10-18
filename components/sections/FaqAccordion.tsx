"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import clsx from "clsx";

export type FaqItem = { q: string; a: React.ReactNode };

export function FaqAccordion({ items, columns = 2 }: { items: FaqItem[]; columns?: 1 | 2 }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  const half = columns === 2 ? Math.ceil(items.length / 2) : items.length;
  const cols = columns === 2 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div className={clsx("grid gap-x-10", columns === 2 && "md:grid-cols-2")}>
      {cols.map((col, c) => (
        <ul key={c} className="border-t border-line">
          {col.map((f, k) => {
            const i = c * half + k;
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left text-[16px] font-semibold leading-snug text-ink"
                  >
                    {f.q}
                    <Plus
                      aria-hidden
                      className={clsx("mt-0.5 size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${uid}-a${i}`}
                      role="region"
                      aria-labelledby={`${uid}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-10 text-[15px] leading-relaxed text-text">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
