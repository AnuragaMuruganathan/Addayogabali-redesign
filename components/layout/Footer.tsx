import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FooterHeight } from "@/components/layout/FooterHeight";
import { footerLinks, site, whatsapp } from "@/lib/site";

const circle =
  "grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink";

/**
 * Kept compact so the closing section of every page and the footer share one
 * screen below the fixed header (see `main > :last-child` in globals.css).
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/75">
      <FooterHeight />
      <Image
        src="/brand/mark-light.png"
        alt=""
        width={760}
        height={680}
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-24 w-[560px] opacity-[0.04] md:w-[760px]"
      />
      <div className="container-x relative">
        <div className="grid gap-5 border-b border-white/10 py-6 md:grid-cols-12 md:gap-x-10 md:gap-y-6 lg:py-7">
          {/* Brand */}
          <div className="md:col-span-12 lg:col-span-4">
            <div className="flex items-center justify-between gap-4 lg:block">
              <Logo tone="light" size="md" />
              <div className="flex gap-2 lg:mt-5 lg:hidden">
                <SocialLinks />
              </div>
            </div>
            <p className="mt-3 hidden max-w-sm text-[18px] font-light uppercase leading-snug tracking-[0.02em] text-white sm:block">
              Movement united with <strong className="font-semibold">breath</strong>, meditation &amp; sound.
            </p>
            <div className="mt-4 hidden gap-2 lg:flex">
              <SocialLinks />
            </div>
          </div>

          {/* Links: accordions on phones, columns from sm up */}
          <div className="divide-y divide-white/10 border-y border-white/10 sm:hidden">
            {footerLinks.map((col) => (
              <details key={col.title} className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-[12px] font-semibold uppercase tracking-[0.18em] text-white/70 [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="grid grid-cols-2 gap-x-4 pb-3 text-[14px]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-block py-2 hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <div className="hidden grid-cols-3 gap-6 sm:grid md:col-span-8 lg:col-span-5">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h2 className="tracked text-[12px] text-white/60">{col.title}</h2>
                <ul className="mt-1.5 text-[14px] leading-snug">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-u inline-block py-[3px] transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h2 className="tracked hidden text-[12px] text-white/60 sm:block">Visit</h2>
            {/* Phones: one row of short labels; full details from sm up */}
            <ul className="flex justify-between text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:hidden">
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 hover:text-white">
                  <MapPin aria-hidden className="size-4 shrink-0" /> Map<span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a href={`tel:+${site.phoneRaw}`} className="flex min-h-11 items-center gap-2 hover:text-white">
                  <Phone aria-hidden className="size-4 shrink-0" /> Call
                </a>
              </li>
              <li>
                <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 hover:text-white">
                  <WhatsAppIcon className="size-4 shrink-0" /> Chat<span className="sr-only"> on WhatsApp (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-2 hover:text-white">
                  <Mail aria-hidden className="size-4 shrink-0" /> Email
                </a>
              </li>
            </ul>
            <ul className="mt-1.5 hidden text-[14px] sm:block">
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 py-1 hover:text-white">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                  <span>{site.address}</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <a href={`tel:+${site.phoneRaw}`} className="flex items-center gap-3 whitespace-nowrap py-1 hover:text-white">
                  <Phone aria-hidden className="size-4 shrink-0" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-1 hover:text-white">
                  <Mail aria-hidden className="size-4 shrink-0" /> {site.email}
                </a>
              </li>
              <li>
                <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-1 hover:text-white">
                  <WhatsAppIcon className="size-4 shrink-0" /> WhatsApp<span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-between gap-x-6 gap-y-1 py-2.5 text-[12.5px] text-white/50">
          <p>
            © {new Date().getFullYear()} ADDA Yoga Bali<span className="hidden sm:inline">. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLinks() {
  return (
    <>
      <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in new tab)" className={circle}>
        <InstagramIcon className="size-5" />
      </a>
      <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in new tab)" className={circle}>
        <FacebookIcon className="size-5" />
      </a>
    </>
  );
}
