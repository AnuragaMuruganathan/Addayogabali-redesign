import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CardLink } from "@/components/sections/CardLink";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { site, whatsapp } from "@/lib/site";

export const metadata = {
  title: "Contact & Location | ADDA Yoga Canggu, Bali",
  description: "Find ADDA Yoga on top of AWAN Connection, Jl. Kayu Manis, Canggu. WhatsApp +62 878 1553 9543.",
  alternates: { canonical: "/contact/" },
};

const channels = [
  { icon: MessageCircle, t: "WhatsApp", v: site.phone, href: whatsapp(), cta: "Start a chat" },
  { icon: Mail, t: "Email", v: site.email, href: `mailto:${site.email}`, cta: "Send an email" },
  { icon: MapPin, t: "Studio", v: "Rooftop of AWAN Connection, Jl. Kayu Manis, Canggu", href: site.mapsUrl, cta: "Get directions" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in"
        emphasis="touch"
        intro="The fastest way to reach us is WhatsApp — we usually reply within the hour."
        image="/media/2025/03/xzwzwlgn8yy5xjb1clmo-1.webp"
        cta={[
          { label: "WhatsApp us", href: whatsapp() },
          { label: "Get directions", href: site.mapsUrl },
        ]}
      />

      <section className="bg-white">
        <h2 className="sr-only">Ways to reach us</h2>
        <RevealGroup className="container-x grid gap-4 py-10 md:grid-cols-3 md:py-12">
          {channels.map(({ icon: Icon, t, v, href, cta }) => (
            <RevealItem key={t}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-8 rounded-md bg-mist p-7 transition-colors hover:bg-charcoal hover:text-white md:p-8"
              >
                <Icon aria-hidden strokeWidth={1.4} className="size-8" />
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate group-hover:text-white/60">{t}</p>
                  <p className="mt-2 text-[18px] font-semibold leading-snug text-ink group-hover:text-white">{v}</p>
                  <p className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.14em]">
                    {cta} <ArrowUpRight aria-hidden className="size-4" />
                  </p>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="bg-mist">
        <div className="container-x grid gap-4 py-10 md:flex-1 md:grid-cols-12">
          <Reveal className="overflow-hidden rounded-md md:col-span-8">
            <iframe
              title="Map to ADDA Yoga Bali"
              src={site.mapsEmbed}
              className="h-[380px] w-full border-0 grayscale-[0.4] md:h-full md:min-h-[300px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
          <div className="grid gap-4 md:col-span-4">
            <CardLink href="/co-working-space-and-cafe/" title="Coworking & Café downstairs" image="/media/2023/12/awan-connection-vs-working-cafes.webp" ratio="aspect-[4/3] md:aspect-auto md:h-full" />
            <Reveal className="flex items-center justify-between gap-4 rounded-md bg-white p-6">
              <p className="text-[15px] font-semibold text-ink">Follow the community</p>
              <div className="flex gap-2">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-charcoal hover:text-white">
                  <InstagramIcon className="size-5" />
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-charcoal hover:text-white">
                  <FacebookIcon className="size-5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
