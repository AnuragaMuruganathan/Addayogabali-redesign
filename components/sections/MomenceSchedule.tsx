"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "https://momence.com/plugin/host-schedule/host-schedule.js";

/**
 * The studio's live Momence schedule (same host id as the original site).
 * The script is only injected once the block nears the viewport.
 *
 * The widget is a classic IIFE bundle: it finds its own tag with
 * `script[host_id][src$="host-schedule.js"]` and renders right after it.
 * Loading it as a classic script (not a module) lets it run again on every
 * mount from the HTTP cache, so no cache-busting query is needed (a query
 * would also break that selector).
 */
export function MomenceSchedule() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const host = ref.current;
    if (!load || !host) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = SRC;
    s.setAttribute("host_id", "46852");
    s.setAttribute("teacher_ids", "[]");
    s.setAttribute("location_ids", "[]");
    s.setAttribute("tag_ids", "[]");
    s.setAttribute("default_filter", "show-all");
    s.setAttribute("locale", "en");
    // Show every class in Bali time and hide the widget's timezone switcher.
    s.setAttribute("lock_timezone", "Asia/Makassar");
    s.onload = () => setReady(true);
    s.onerror = () => setReady(true);
    // the widget renders beside its own <script>, so it must live inside the wrapper
    host.appendChild(s);
    return () => {
      s.remove();
      host.querySelector("#momence-plugin-host-schedule")?.remove();
    };
  }, [load]);

  return (
    <div ref={ref} aria-busy={!ready} className="momence-wrap min-h-[520px] max-w-[860px]">
      <p role="status" aria-live="polite" className={ready ? "sr-only" : "py-20 text-[15px] text-slate"}>
        {ready ? "Class schedule loaded" : "Loading this week’s classes…"}
      </p>
      <style>{`
        :root {
          --momenceColorBackground: #ffffff;
          --momenceColorPrimary: 46, 49, 53;
          --momenceColorBlack: 40, 42, 44;
        }
      `}</style>
    </div>
  );
}
