"use client";

import { useEffect, useRef } from "react";

/** Publishes the footer's height as `--footer-h` so the last page section can fill the rest of the screen. */
export function FooterHeight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const footer = ref.current?.closest("footer");
    if (!footer) return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty("--footer-h", `${footer.offsetHeight}px`));
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
