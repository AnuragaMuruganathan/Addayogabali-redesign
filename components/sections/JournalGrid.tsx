"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { CardLink } from "@/components/sections/CardLink";

type Post = { href: string; title: string; image?: string; date: string; topic: string };

const PAGE = 12;

export function JournalGrid({ posts }: { posts: Post[] }) {
  const topics = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.topic)))], [posts]);
  const [topic, setTopic] = useState("All");
  const [count, setCount] = useState(PAGE);
  const filtered = topic === "All" ? posts : posts.filter((p) => p.topic === topic);
  const visible = filtered.slice(0, count);

  return (
    <section className="section bg-mist">
      <div className="container-x">
        <div role="tablist" aria-label="Filter articles" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={topic === t}
              onClick={() => {
                setTopic(t);
                setCount(PAGE);
              }}
              className={clsx(
                "min-h-11 shrink-0 cursor-pointer rounded-full border px-5 text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors",
                topic === t ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-charcoal",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.href}>
              <CardLink href={p.href} title={p.title} image={p.image} meta={`${p.topic} · ${p.date}`} ratio="aspect-[4/3]" />
            </li>
          ))}
        </ul>
        {count < filtered.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setCount((c) => c + PAGE)}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-charcoal px-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-ink"
            >
              Load more ({filtered.length - count})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
