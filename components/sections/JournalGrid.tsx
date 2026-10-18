"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { CardLink } from "@/components/sections/CardLink";

type Post = { href: string; title: string; image?: string; date: string; topic: string };

const PAGE = 12;

export function JournalGrid({ posts }: { posts: Post[] }) {
  const topics = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.topic)))], [posts]);
  const [topic, setTopic] = useState("All");
  const [count, setCount] = useState(PAGE);
  const [announce, setAnnounce] = useState("");
  const list = useRef<HTMLUListElement>(null);
  /** Index of the first card added by "Load more"; focus moves there once rendered. */
  const focusFrom = useRef<number | null>(null);
  const filtered = topic === "All" ? posts : posts.filter((p) => p.topic === topic);
  const visible = filtered.slice(0, count);

  // Restore the filter from ?topic= on first load.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topics.includes(t)) setTopic(t);
  }, [topics]);

  useEffect(() => {
    if (focusFrom.current === null) return;
    list.current?.children[focusFrom.current]?.querySelector<HTMLElement>("a")?.focus();
    focusFrom.current = null;
  }, [count]);

  const choose = (t: string) => {
    setTopic(t);
    setCount(PAGE);
    setAnnounce("");
    const url = new URL(window.location.href);
    if (t === "All") url.searchParams.delete("topic");
    else url.searchParams.set("topic", t);
    window.history.replaceState(window.history.state, "", url);
  };

  const loadMore = () => {
    const added = Math.min(PAGE, filtered.length - count);
    focusFrom.current = count;
    setCount((c) => c + PAGE);
    setAnnounce(`${added} more ${added === 1 ? "article" : "articles"} loaded`);
  };

  return (
    <section className="section bg-mist">
      <div className="container-x">
        <div role="group" aria-label="Filter articles" className="no-scrollbar -mx-4 mb-7 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:px-0">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => choose(t)}
              className={clsx(
                "min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors",
                topic === t ? "border-charcoal bg-charcoal text-white" : "border-line bg-white text-ink hover:border-charcoal",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <ul ref={list} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.href}>
              <CardLink href={p.href} title={p.title} image={p.image} meta={`${p.topic} · ${p.date}`} ratio="aspect-[4/3]" />
            </li>
          ))}
        </ul>
        <p role="status" aria-live="polite" className="sr-only">
          {announce}
        </p>
        {count < filtered.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={loadMore}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-charcoal px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-ink"
            >
              Load more ({filtered.length - count})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
