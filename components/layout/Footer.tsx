import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { footerLinks, site, whatsapp } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/75">
      <Image
        src="/brand/mark-light.png"
        alt=""
        width={760}
        height={680}
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-24 w-[560px] opacity-[0.04] md:w-[760px]"
      />
      <div className="container-x relative">
        <div className="grid gap-10 border-b border-white/10 py-10 md:grid-cols-12 md:py-12">
          <div className="md:col-span-5">
            <Logo tone="light" size="md" />
            <p className="mt-5 max-w-sm text-[22px] font-light uppercase leading-snug tracking-[0.02em] text-white">
              Movement united with <strong className="font-semibold">breath</strong>, meditation &amp; sound.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (opens in new tab)"
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (opens in new tab)"
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink"
              >
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h2 className="tracked text-[12px] text-white/60">{col.title}</h2>
                <ul className="mt-2 space-y-0.5 text-[14px]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-u inline-block py-1.5 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 border-b border-white/10 py-5 text-[14px] md:grid-cols-12 md:gap-10">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 py-1 hover:text-white md:col-span-5">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" /> {site.address}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-8 md:col-span-7">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-2">
              <a href={`tel:+${site.phoneRaw}`} className="inline-flex items-center gap-3 py-1 hover:text-white">
                <Phone aria-hidden className="size-4 shrink-0" /> {site.phone}
              </a>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60 hover:text-white"
              >
                WhatsApp<span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-1 hover:text-white">
              <Mail aria-hidden className="size-4 shrink-0" /> {site.email}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-[12.5px] text-white/50">
          <p>© {new Date().getFullYear()} ADDA Yoga Bali. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 py-1.5 hover:text-white">
            Back to top <ArrowUpRight aria-hidden className="size-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}
