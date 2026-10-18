"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { whatsapp } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/**
 * Floating WhatsApp button. Hidden over the hero (which has its own CTAs) and
 * over the footer (so it never covers "Back to top" or the contact row).
 */
export function WhatsAppFab() {
  const [pastHero, setPastHero] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const footer = document.querySelector("footer");
    const io = footer ? new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting)) : null;
    if (footer && io) io.observe(footer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const shown = pastHero && !atFooter;
  return (
    <a
      href={whatsapp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ADDA Yoga on WhatsApp"
      aria-hidden={!shown}
      tabIndex={shown ? undefined : -1}
      className={clsx(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[opacity,transform] duration-300 hover:scale-105 md:bottom-7 md:right-7 md:size-14",
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-6 md:size-7" />
    </a>
  );
}
