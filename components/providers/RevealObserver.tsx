"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-in), [data-reveal-group]:not(.is-in)";

/** Adds `.is-in` to Reveal blocks as they enter the viewport, including ones added later. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.hasAttribute("data-reveal-group")) {
            el.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((item, i) => {
              item.style.setProperty("--rd", `calc(var(--rs, 0.08s) * ${i})`);
            });
          }
          el.classList.add("is-in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    window.__revealReady = true;
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}
