import itemsJson from "@/content/items.json";
import imagesJson from "@/content/images.json";

export type Section = { heading: string; text: string; bullets: string[]; image?: string };
export type Faq = { q: string; a: string };
export type Item = {
  slug: string;
  kind: "page" | "post" | "event";
  title: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  image?: string;
  intro: string;
  sections: Section[];
  faqs: Faq[];
  gallery: string[];
};
export type Img = { src: string; w: number; h: number; alt: string };
export type Template = "landing" | "product" | "article" | "legal" | "event";

const items = itemsJson as Item[];
const images = imagesJson as Record<string, Img>;
const bySlug = new Map(items.map((i) => [i.slug, i]));

/** Pages with their own hand-built route under /app. */
export const CUSTOM_ROUTES = new Set([
  "home",
  "about",
  "the-studio-vibe",
  "classes-membership",
  "timetables-and-yoga-schedule",
  "pricing-and-membership",
  "our-yoga-teachers-in-bali",
  "private-yoga-bali",
  "yoga-teacher-training-bali",
  "events-and-workshops",
  "contact",
  "faqs",
  "blog-page",
]);

const PRODUCT = /(for-sale|for-rent|rental|material-to-rent)/;
const LEGAL = new Set(["privacy-policy", "terms-and-conditions"]);

export function templateFor(item: Item): Template {
  if (item.kind === "event") return "event";
  if (LEGAL.has(item.slug)) return "legal";
  if (item.kind === "post") return "article";
  if (PRODUCT.test(item.slug)) return "product";
  return "landing";
}

export const getItem = (slug: string) => bySlug.get(slug);
export const allItems = () => items;
export const posts = () =>
  items.filter((i) => i.kind === "post").sort((a, b) => (a.date < b.date ? 1 : -1));
export const events = () => items.filter((i) => i.kind === "event");

/** Routes served by app/[slug] (everything except hand-built pages and events). */
export const slugRouteItems = () => items.filter((i) => i.kind !== "event" && !CUSTOM_ROUTES.has(i.slug));

export function img(src?: string): Img | undefined {
  if (!src) return undefined;
  return images[src];
}

export const FALLBACK_HERO = "/media/2024/04/img-1842.webp";

const isLandscape = (src: string) => {
  const m = images[src];
  return !!m && m.w / m.h >= 1.15 && m.w >= 900;
};

/** Topic-matched wide photos from the site's own library, used when a page has none. */
const TOPIC_HEROES: [RegExp, string][] = [
  [/pilates/, "/media/2026/02/pilates-mat.webp"],
  [/sound|bowl|nidra|singing/, "/media/2026/06/sound-therapy.webp"],
  [/breath/, "/media/2026/05/embodied-breath-academy-karina-kalilah-breathwork-bali-1667.webp"],
  [/reiki|heal|chakra|energy|wellness/, "/media/2026/02/balance-your-bodys-energy-with-reiki.webp"],
  [/kundalini/, "/media/2026/04/kundalini-yoga-scaled-1.webp"],
  [/fire|ceremon|cacao|purification|moon/, "/media/2025/07/mconverter-eu-hero-fire-ceremony-web.webp"],
  [/retreat|honeymoon|wedding|bachelor|corporate|venue|birthday/, "/media/2026/02/how-to-host-a-wellness-retreat-in-bali.webp"],
];

/** Hero backgrounds need wide photos: posters (portrait, with text) are kept for galleries. */
export function heroImage(item: Item): string {
  const pool = [item.image, ...item.gallery, ...item.sections.map((s) => s.image)].filter(Boolean) as string[];
  const own = pool.find(isLandscape);
  if (own) return own;
  const topic = TOPIC_HEROES.find(([re, src]) => re.test(item.slug) && images[src]);
  return topic ? topic[1] : FALLBACK_HERO;
}

/** All distinct imagery for an item except the chosen hero. */
export function imagesFor(item: Item, exclude?: string): string[] {
  const all = [item.image, ...item.gallery].filter(Boolean) as string[];
  return [...new Set(all)].filter((s) => s !== exclude && images[s]);
}

const GLUED = /[a-z][A-Z][a-z]+[A-Z]/;

/** Final presentation clean-up for imported copy. */
export function tidy(item: Item): Item {
  const sections = item.sections
    .map((s) => ({
      ...s,
      heading: titleCase(s.heading.replace(/\s*[|:–-]\s*(private yoga bali|adda yoga.*)$/i, "")),
      bullets: s.bullets
        .filter((b) => !GLUED.test(b))
        .filter((b) => b.length > 2)
        .map((b) => clip(b.replace(/\s+([,.!?])/g, "$1"), 150)),
      text: s.text.replace(/\s+([,.!?])/g, "$1"),
    }))
    // headless bullet-only blocks are usually internal link lists from the old theme
    .filter((s) => s.heading && (s.text || s.bullets.length));
  return { ...item, title: cleanTitle(item.title), sections };
}

/** Keep whole sentences up to `max` chars; otherwise cut at a word. */
function clip(s: string, max: number) {
  if (s.length <= max) return s;
  const parts = s.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const p of parts) {
    if ((out + p).length > max) break;
    out += p;
  }
  return out.trim() || s.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

export function cleanTitle(t: string) {
  // "Private Yoga Bali | Mobile Private yoga experience in all Bali" -> first part
  const first = t.split(/\s[|–]\s|\s:\s/)[0].trim();
  return titleCase(first.length > 8 ? first : t);
}

function titleCase(s: string) {
  if (s !== s.toUpperCase() || s.length < 4) return s.trim();
  return s
    .toLowerCase()
    .replace(/(^|\s)(\p{L})/gu, (_m, a, b) => a + b.toUpperCase())
    .replace(/\b(Adda)\b/g, "ADDA")
    .trim();
}

/** Split a title for the display style: last 1–2 words emphasised. */
export function splitEmphasis(title: string): [string, string] {
  const words = title.split(" ");
  if (words.length <= 2) return ["", title];
  const n = words.length > 5 ? 2 : 1;
  return [words.slice(0, -n).join(" "), words.slice(-n).join(" ")];
}

/** Find related items by shared keywords in slug. */
export function related(item: Item, limit = 3): Item[] {
  const keys = ["sound", "breath", "pilates", "kundalini", "cacao", "meditation", "yoga", "healing", "retreat", "ceremony"].filter(
    (k) => item.slug.includes(k),
  );
  const scored = items
    .filter((i) => i.slug !== item.slug && i.image && i.kind !== "event")
    .map((i) => ({ i, s: keys.filter((k) => i.slug.includes(k)).length + (i.kind === item.kind ? 0.5 : 0) }))
    .filter((x) => x.s > 0.5)
    .sort((a, b) => b.s - a.s);
  return scored.slice(0, limit).map((x) => x.i);
}

export function formatDate(d: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
