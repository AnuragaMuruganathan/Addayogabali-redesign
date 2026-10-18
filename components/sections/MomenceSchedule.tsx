"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The studio's live Momence schedule (same host id as the original site).
 * The script is only injected once the block nears the viewport.
 */
let mounts = 0;

export function MomenceSchedule() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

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
    s.type = "module";
    s.async = true;
    // module scripts only execute once per URL, so later visits need a fresh one
    s.src = `https://momence.com/plugin/host-schedule/host-schedule.js${mounts++ ? `?v=${Date.now()}` : ""}`;
    s.setAttribute("host_id", "46852");
    s.setAttribute("teacher_ids", "[]");
    s.setAttribute("location_ids", "[]");
    s.setAttribute("tag_ids", "[]");
    s.setAttribute("default_filter", "show-all");
    s.setAttribute("locale", "en");
    // the widget renders beside its own <script>, so it must live inside the wrapper
    host.appendChild(s);
    return () => s.remove();
  }, [load]);

  return (
    <div ref={ref} className="momence-wrap min-h-[520px] rounded-md bg-white p-3 md:p-6">
      <div id="ribbon-schedule" />
      {!load && <p className="py-20 text-center text-slate">Loading this week&apos;s classes…</p>}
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
