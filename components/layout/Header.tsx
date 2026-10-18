"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, site, whatsapp, type NavItem } from "@/lib/site";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const panelId = (label: string) => `mega-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** How the open panel was opened: hover panels close on mouse leave, click panels toggle on click. */
  const openedBy = useRef<"hover" | "click" | null>(null);
  /** Set when a panel is opened from the keyboard so focus moves into it once rendered. */
  const focusPanel = useRef(false);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const hamburger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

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
    if (!mobile) return;
    const html = document.documentElement;
    const body = document.body;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [mobile]);

  const close = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openedBy.current = null;
    setOpen(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = triggers.current[open];
      const hadFocus = trigger?.parentElement?.contains(document.activeElement);
      close();
      if (hadFocus) trigger?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open || !focusPanel.current) return;
    focusPanel.current = false;
    const id = requestAnimationFrame(() => {
      document.getElementById(panelId(open))?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open]);

  const solid = scrolled || open !== null;
  const tone = solid ? "dark" : "light";

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (open !== label) openedBy.current = "hover";
    setOpen(label);
  };
  const leave = () => {
    if (openedBy.current !== "hover") return;
    closeTimer.current = setTimeout(close, 140);
  };

  const toggle = (label: string, keyboard: boolean) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (open === label && openedBy.current === "click") {
      close();
      return;
    }
    openedBy.current = "click";
    if (open === label) {
      // already showing from hover: just move keyboard focus into it
      if (keyboard) document.getElementById(panelId(label))?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
      return;
    }
    focusPanel.current = keyboard;
    setOpen(label);
  };

  const navCls =
    "flex h-full min-h-11 items-center whitespace-nowrap px-2 py-3 text-[14px] font-semibold uppercase tracking-[0.04em] min-[1400px]:tracking-[0.06em] transition-opacity min-[1400px]:px-3.5 min-[1400px]:text-[15px]";

  return (
    <>
      <header
        ref={header}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
          solid ? "bg-white/95 text-ink shadow-[0_1px_0_rgba(40,42,44,0.08)] backdrop-blur-md" : "bg-transparent text-white",
        )}
        onMouseLeave={leave}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo tone={tone} size="md" priority />

          <nav aria-label="Main" className="hidden h-full items-center xl:flex">
            <ul className="flex h-full items-center">
              {nav.map((item) => (
                <li
                  key={item.label}
                  className="h-full"
                  onMouseEnter={() => (item.children ? enter(item.label) : openedBy.current !== "click" && close())}
                  onBlur={(e) => {
                    if (item.children && open === item.label && !e.currentTarget.contains(e.relatedTarget as Node | null)) close();
                  }}
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        ref={(el) => {
                          triggers.current[item.label] = el;
                        }}
                        aria-expanded={open === item.label}
                        aria-controls={panelId(item.label)}
                        onClick={(e) => toggle(item.label, e.detail === 0)}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            if (open === item.label) {
                              document.getElementById(panelId(item.label))?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
                            } else {
                              toggle(item.label, true);
                            }
                          }
                        }}
                        className={clsx(
                          navCls,
                          "cursor-pointer gap-1",
                          isActive(pathname, item) ? "opacity-100" : "opacity-85 hover:opacity-100",
                        )}
                      >
                        {item.label}
                        <ChevronDown aria-hidden className={clsx("size-3.5 transition-transform duration-300", open === item.label && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {open === item.label && (
                          <motion.div
                            key={item.label}
                            id={panelId(item.label)}
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-x-0 top-full hidden border-t border-line bg-white text-ink xl:block"
                          >
                            <MegaPanel item={item} pathname={pathname} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={clsx(navCls, isActive(pathname, item) ? "opacity-100" : "opacity-85 hover:opacity-100")}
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
                "hidden min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-5 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 sm:inline-flex",
                solid ? "bg-charcoal text-white hover:bg-ink" : "bg-white text-ink hover:bg-mist",
              )}
            >
              Book a class
              <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only"> (opens WhatsApp)</span>
            </a>
            <button
              ref={hamburger}
              type="button"
              aria-label="Open menu"
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile(true)}
              className="grid size-11 cursor-pointer place-items-center rounded-full xl:hidden"
            >
              <Menu aria-hidden className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <MobileMenu
            onClose={() => {
              setMobile(false);
              hamburger.current?.focus();
            }}
            pathname={pathname}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function isActive(pathname: string, item: NavItem) {
  if (pathname === item.href) return true;
  return item.children?.some((c) => c.href === pathname) ?? false;
}

function MegaPanel({ item, pathname }: { item: NavItem; pathname: string }) {
  const links = item.children ?? [];
  return (
    <div className="container-x grid grid-cols-12 gap-8 py-8">
      <div className="col-span-3 flex flex-col justify-between border-r border-line pr-8">
        <p className="text-[26px] font-light uppercase leading-tight tracking-[0.02em] text-ink">{item.label}</p>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent-deep"
        >
          All {item.label} <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className={clsx("grid content-start gap-x-8 gap-y-1", item.image ? "col-span-6 grid-cols-2" : "col-span-9 grid-cols-3")}>
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className="group flex h-full min-h-11 flex-col justify-center rounded-md px-3 py-2.5 transition-colors hover:bg-mist aria-[current=page]:bg-mist"
            >
              <span className="flex items-center justify-between text-[14px] font-semibold text-ink">
                {l.label}
                <ArrowUpRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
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
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab" || !dialog.current) return;
    const items = Array.from(dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <motion.div
      ref={dialog}
      id="mobile-menu"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35 } }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[60] flex flex-col bg-ink text-white xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-lenis-prevent
      onKeyDown={onKeyDown}
    >
      <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <Logo tone="light" size="md" />
        <button ref={closeBtn} type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 cursor-pointer place-items-center rounded-full">
          <X aria-hidden className="size-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto overscroll-contain pb-8">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          <li>
            <Link
              href="/"
              onClick={onClose}
              aria-current={current("/")}
              className={clsx("block py-4 text-[22px] font-light uppercase tracking-[0.04em]", pathname === "/" && "font-medium")}
            >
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
                    aria-controls={`m-${panelId(item.label)}`}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[22px] font-light uppercase tracking-[0.04em]"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={clsx("size-5 transition-transform", expanded === item.label && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === item.label && (
                      <motion.ul
                        id={`m-${panelId(item.label)}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {item.children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link
                              href={c.href}
                              onClick={onClose}
                              aria-current={current(c.href)}
                              className="block py-2.5 pl-4 text-[15px] text-white/75 hover:text-white aria-[current=page]:text-white"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                        <li aria-hidden className="h-3" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={current(item.href)}
                  className={clsx("block py-4 text-[22px] font-light uppercase tracking-[0.04em]", pathname === item.href && "font-medium")}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3 text-[14px] text-white/75">
          <a
            href={whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white text-[13px] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Book on WhatsApp <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          <a href={`mailto:${site.email}`} className="mt-2 py-1">
            {site.email}
          </a>
          <span>{site.addressShort}</span>
        </div>
      </nav>
    </motion.div>
  );
}
