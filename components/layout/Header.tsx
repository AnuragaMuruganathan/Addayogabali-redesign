"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, site, whatsapp, type NavItem } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open !== null;
  const tone = solid ? "dark" : "light";

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const active = nav.find((n) => n.label === open);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
          solid ? "bg-white/95 text-ink shadow-[0_1px_0_rgba(40,42,44,0.08)] backdrop-blur-md" : "bg-transparent text-white",
        )}
        onMouseLeave={leave}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo tone={tone} size="md" />

          <nav aria-label="Main" className="hidden h-full items-center xl:flex">
            <ul className="flex h-full items-center">
              {nav.map((item) => (
                <li key={item.label} className="h-full" onMouseEnter={() => (item.children ? enter(item.label) : setOpen(null))}>
                  {item.children ? (
                    <button
                      type="button"
                      aria-expanded={open === item.label}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      onFocus={() => enter(item.label)}
                      className={clsx(
                        "flex h-full cursor-pointer items-center gap-1 whitespace-nowrap px-2 text-[14px] font-semibold uppercase tracking-[0.04em] min-[1400px]:tracking-[0.06em] transition-opacity min-[1400px]:px-3.5 min-[1400px]:text-[15px]",
                        isActive(pathname, item) ? "opacity-100" : "opacity-85 hover:opacity-100",
                      )}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={clsx("size-3.5 transition-transform duration-300", open === item.label && "rotate-180")} />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={clsx(
                        "flex h-full items-center whitespace-nowrap px-2 text-[14px] font-semibold uppercase tracking-[0.04em] min-[1400px]:tracking-[0.06em] transition-opacity min-[1400px]:px-3.5 min-[1400px]:text-[15px]",
                        isActive(pathname, item) ? "opacity-100" : "opacity-85 hover:opacity-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 sm:inline-flex",
                solid ? "bg-charcoal text-white hover:bg-ink" : "bg-white text-ink hover:bg-mist",
              )}
            >
              Book a class
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
              className="grid size-11 cursor-pointer place-items-center rounded-full xl:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {active?.children && (
            <motion.div
              key={active.label}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-white xl:block"
              onMouseEnter={() => enter(active.label)}
            >
              <MegaPanel item={active} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>{mobile && <MobileMenu onClose={() => setMobile(false)} pathname={pathname} />}</AnimatePresence>
    </>
  );
}

function isActive(pathname: string, item: NavItem) {
  if (pathname === item.href) return true;
  return item.children?.some((c) => c.href === pathname) ?? false;
}

function MegaPanel({ item }: { item: NavItem }) {
  const links = item.children ?? [];
  return (
    <div className="container-x grid grid-cols-12 gap-8 py-8">
      <div className="col-span-3 flex flex-col justify-between border-r border-line pr-8">
        <p className="text-[26px] font-light uppercase leading-tight tracking-[0.02em] text-ink">{item.label}</p>
        <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent-deep">
          Overview <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className={clsx("grid content-start gap-x-8 gap-y-1", item.image ? "col-span-6 grid-cols-2" : "col-span-9 grid-cols-3")}>
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="group block rounded-md px-3 py-2.5 transition-colors hover:bg-mist">
              <span className="flex items-center justify-between text-[14px] font-semibold text-ink">
                {l.label}
                <ArrowUpRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              {l.note && <span className="mt-0.5 block text-[13px] text-slate">{l.note}</span>}
            </Link>
          </li>
        ))}
      </ul>
      {item.image && (
        <div className="relative col-span-3 overflow-hidden rounded-md">
          <Image src={item.image} alt="" fill sizes="25vw" className="object-cover" />
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35 } }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[60] flex flex-col bg-ink text-white xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-lenis-prevent
    >
      <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <Logo tone="light" size="md" />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 cursor-pointer place-items-center rounded-full">
          <X className="size-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pb-8">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          <li>
            <Link href="/" className={clsx("block py-4 text-[22px] font-light uppercase tracking-[0.04em]", pathname === "/" && "font-medium")}>
              Home
            </Link>
          </li>
          {nav.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[22px] font-light uppercase tracking-[0.04em]"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={clsx("size-5 transition-transform", expanded === item.label && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === item.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {item.children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link href={c.href} className="block py-2.5 pl-4 text-[15px] text-white/75 hover:text-white">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href={item.href} className="block py-4 text-[22px] font-light uppercase tracking-[0.04em]">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3 text-[14px] text-white/75">
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
            Book on WhatsApp <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a href={`mailto:${site.email}`} className="mt-2">{site.email}</a>
          <span>{site.addressShort}</span>
        </div>
      </nav>
    </motion.div>
  );
}
