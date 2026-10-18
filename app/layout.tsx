import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { RevealObserver } from "@/components/providers/RevealObserver";
import { site } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ADDA Yoga Bali — Yoga Studio in Canggu",
    template: "%s",
  },
  description:
    "Yoga, meditation, breathwork and sound healing in Canggu, Bali. Daily group classes, private yoga at your villa, events and Yoga Alliance teacher training.",
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  icons: { icon: "/brand/mark-dark.png" },
};

export const viewport: Viewport = {
  themeColor: "#282a2c",
  viewportFit: "cover",
};

// Marks JS as running before first paint so reveal animations can start hidden.
// If the bundle never boots, the class is removed after 3s and content shows as-is.
const jsFlag = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove("js")},3000)`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  image: `${site.url}/brand/mark-dark.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Kayu Manis",
    addressLocality: "Canggu",
    addressRegion: "Bali",
    postalCode: "80351",
    addressCountry: "ID",
  },
  sameAs: [site.instagram, site.facebook],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable} id="top" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <RevealObserver />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <WhatsAppFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
