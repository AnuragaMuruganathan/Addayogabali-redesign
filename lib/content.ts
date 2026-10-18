import itemsJson from "@/content/items.json";
import imagesJson from "@/content/images.json";
import postersJson from "@/content/posters.json";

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

const images = imagesJson as Record<string, Img>;

export const FALLBACK_HERO = "/media/2026/02/1000-1749021509.webp";

const isLandscape = (src: string) => {
  const m = images[src];
  return !!m && m.w / m.h >= 1.15 && m.w >= 900;
};

/** Topic-matched wide photos from the site's own library, used when a page has none. */
const TOPIC_HEROES: [RegExp, string][] = [
  [/pilates/, "/media/2024/07/ahmet-kurt-pmqkbauci6e-unsplash.webp"],
  [/sound|bowl|nidra|singing/, "/media/2026/06/sound-therapy.webp"],
  [/breath/, "/media/2026/05/embodied-breath-academy-karina-kalilah-breathwork-bali-1667.webp"],
  [/reiki|heal|chakra|energy|wellness/, "/media/2026/02/balance-your-bodys-energy-with-reiki.webp"],
  [/kundalini/, "/media/2026/04/kundalini-yoga-scaled-1.webp"],
  [/fire|ceremon|cacao|purification|moon/, "/media/2025/07/mconverter-eu-hero-fire-ceremony-web.webp"],
  [/retreat|honeymoon|wedding|bachelor|corporate|venue|birthday/, "/media/2026/02/how-to-host-a-wellness-retreat-in-bali.webp"],
];

/** Imported flyers with text, prices or QR codes baked in (classified by hand). Never used as content or card images. */
const POSTERS = new Set(postersJson as string[]);
export const isPoster = (src?: string) => !!src && POSTERS.has(src);

/** Drops poster images; a poster featured image is replaced by the item's first real photo, preferring landscape. */
function withoutPosters(item: Item): Item {
  const sections = item.sections.map((s) => (isPoster(s.image) ? { ...s, image: undefined } : s));
  const gallery = item.gallery.filter((g) => !isPoster(g));
  let image = item.image;
  if (isPoster(image)) {
    const pool = [...gallery, ...sections.map((s) => s.image)].filter((x): x is string => !!x && !!images[x]);
    image =
      pool.find((x) => images[x].w >= images[x].h) ??
      pool[0] ??
      TOPIC_HEROES.find(([re]) => re.test(item.slug))?.[1] ??
      FALLBACK_HERO;
  }
  return { ...item, image, sections, gallery };
}

const items = (itemsJson as Item[]).map(withoutPosters);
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

const ENTITIES: Record<string, string> = {
  amp: "&", nbsp: " ", quot: '"', apos: "'", lt: "<", gt: ">", hellip: "…", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", times: "×", eacute: "é",
};

/** Decode HTML entities left over from the WordPress export. */
export function decode(s: string): string {
  if (!s || !s.includes("&")) return s;
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n === 160 ? 32 : n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

const SHORTCODE = /\[\/?[a-z_]+[^\]]*\]?/g;
const ELLIPSIS = /\s*(…|\.\.\.)\s*$/;
const space = (s: string) =>
  decode(s)
    .replace(/\s+/g, " ")
    .replace(/([a-z]):([A-Z])/g, "$1: $2")
    .replace(/\s+([,.!?;:])/g, "$1").trim();

/** Words that can't end a phrase: cut before them when repairing a truncated clause. */
const BREAK =
  /^(and|or|but|nor|with|without|for|to|of|in|on|at|by|from|into|onto|through|across|within|while|that|which|who|where|when|as|so|than|the|a|an|your|our|their|its|this|these|those|every|each|any|some|all|more|most|such|based|including|like|via|whether|plus|both|either|amidst|amid|among|between|after|before|during|until|under|over|around|about|ensure|ensures|ensuring|providing|offering|making|helping|allowing|creating|using)$/i;
/** Words that dangle if left at the end of a phrase ("designed", "ideal"). */
const DANGLE = /^(designed|ideal|perfect|built|engineered|crafted|tailored|aimed|held|led|conducted|used|able|ready|great|suitable|meant|is|are|was|were|be|can|will|may|helps?|allows?|provides?|offers?|you|we|it|they|major|minor|key|overall|personal|deeper|profound|specific|unique|diverse|traditional|ultimate|total|complete|holistic|natural|full|entire|daily|real|true|new|paired|famous|focused|renowned|popular|aimed|conscious|combined|coupled|known|located|based)$/i;
const SUBORD = /^(while|although|though|whether|if|when|as|because|unlike|whereas|since|for many|for those|following|after|before|during|with|by|from|through|in addition|based on|located|known as|designed|built|crafted|beyond|thanks to|due to)\b/i;
/** After a leading subordinate clause, the main clause starts with a subject ("we", "our mats"). */
const MAIN = /, (we|you|our|your|the|this|these|it|its|they|their|each|every|yoga|a|an)\b/i;

/** Verbs/adverbs that leave a phrase hanging when they end it ("guides", "to match", "is added"). */
const VERBISH =
  /^(guides?|pass|passes|match|understand|back|synonymous|added|conducts?|engage|explore|discover|experience|enjoy|feel|find|help|make|take|bring|keep|leave|let|get|give|go|come|see|become|remain|stay|deeply|gently|truly|fully|naturally|specifically|perfectly|also|just|even|only|very)$/i;
const AUX = /^(to|is|are|was|were|be|been|will|can|may|might|could|should|would|must|has|have|had|not)$/i;

/** True if a phrase can end on this word list without sounding cut off. */
function goodEnd(head: string[]): boolean {
  const last = strip(head[head.length - 1] ?? "");
  const prev = strip(head[head.length - 2] ?? "");
  if (!last || BREAK.test(last) || DANGLE.test(last) || VERBISH.test(last) || AUX.test(last)) return false;
  if (/^[a-z]+ing$/.test(last) && !/^(clothing|bedding|healing|breathing|training|setting|offering|wellbeing|well-being|morning|evening|building|living|thing|ceiling)$/i.test(last)) return false;
  if (AUX.test(prev) || /^(that|which|who|you|we|they|it|i|you[’']ll|we[’']ll|you[’']re|we[’']re)$/i.test(prev)) return false;
  return true;
}

/** Cut a truncated phrase back to its last clean break point (comma, dash, preposition). */
function cutToBreak(body: string): string {
  const s = body.replace(ELLIPSIS, "");
  if (/[,;—–]\s*$/.test(s)) return finish(s);
  const words = s.split(" ");
  // walk back through cut points (a comma/dash, or a function word starting the tail) to the first clean ending
  for (let i = words.length - 1; i > 0; i--) {
    const prev = words[i - 1];
    // "the heart of …" can't be cut before "of" without losing its sense
    if (/^(of|as)$/i.test(words[i]) && !/[,;]$/.test(prev)) continue;
    if (/[,;]$/.test(prev) || BREAK.test(words[i]) || /[—–]/.test(words[i])) {
      let head = words.slice(0, i);
      if (/[—–]/.test(words[i]) && !BREAK.test(words[i])) head = [...head, words[i].split(/[—–]/)[0]].filter(Boolean);
      // an unclosed bracket can't be cut inside
      if ((head.join(" ").match(/\(/g) ?? []).length > (head.join(" ").match(/\)/g) ?? []).length) continue;
      // "sessions designed" -> "sessions"
      while (head.length > 3 && DANGLE.test(strip(head[head.length - 1])) && !/[,;]$/.test(head[head.length - 2])) head.pop();
      if (head.length >= 3 && goodEnd(head)) return finish(head.join(" "));
    }
  }
  return "";
}

const strip = (w: string) => w.replace(/[,;:—–.]+$/, "");
const finish = (s: string) => {
  const t = s.replace(/[\s,;:—–-]+$/, "").replace(/\s*\(\s*$/, "").trim();
  if (!t) return "";
  return /([.!?]|[.!?,]["”’])$/.test(t) ? t.replace(/,(["”’])$/, ".$1") : t + ".";
};

/**
 * Repair a string the importer truncated with "…": prefer the last whole sentence,
 * else the last whole clause; never return a trailing ellipsis.
 */
export function untruncate(s: string, minSentence = 40): string {
  if (!ELLIPSIS.test(s)) return s;
  const raw = s.replace(ELLIPSIS, "");
  const sentence = raw.match(/^.*[.!?](?=\s)/);
  if (sentence && sentence[0].length >= minSentence) return sentence[0].trim();
  return cutToBreak(raw + "…");
}

const LABEL = /^(.{2,70}?)(?::\s| — | – )(.+)$/;

/** Split "Label: text" / "Label — text" bullets. Returns [label, body] or [undefined, text]. */
export function splitLabel(b: string): [string | undefined, string] {
  const m = b.match(LABEL);
  if (!m || /[.!?]/.test(m[1]) || m[1].split(" ").length > 10) return [undefined, b];
  return [m[1].trim(), m[2].trim()];
}

function fixBullet(b: string): string | undefined {
  b = space(b);
  if (b.length <= 2 || GLUED.test(b)) return undefined;
  const truncated = ELLIPSIS.test(b);
  if (!truncated && b.length <= 220) return b;
  const [label, rawBody] = splitLabel(b);
  if (label) {
    // keyword-stuffed labels ("Title | Tagline — …") are pasted page headers, not list items
    if (/ \| /.test(label)) return undefined;
    // "Label: Subtitle In Caps — text": drop the subtitle so there's one label
    const sub = rawBody.match(/^([^.!?]{3,70}) [—–] (.+)$/);
    const body = sub && looksLikeTitle(sub[1]) ? sub[2] : rawBody;
    let fixed = truncated ? untruncate(body, 30) : clip(body, 200);
    // a lone subordinate clause ("While group workshops offer…") isn't a statement
    if (fixed && truncated && SUBORD.test(fixed) && !MAIN.test(fixed)) fixed = "";
    if (!fixed || fixed.split(" ").length < 3) return undefined; // label-only bullets read as orphans
    return `${label} — ${fixed}`;
  }
  const fixed = truncated ? untruncate(b) : clip(b, 200);
  return fixed && fixed.split(" ").length >= 3 ? fixed : undefined;
}

/** Title Case, no period, 5+ words: a sub-heading the importer flattened into a list. */
const looksLikeHeading = (b: string) => {
  if (/[.!?:]$/.test(b) || splitLabel(b)[0]) return false;
  return b.split(" ").length >= 5 && looksLikeTitle(b);
};

/** Mostly Title Case words (ignoring short connectives). */
function looksLikeTitle(s: string) {
  const words = s.split(" ").filter((w) => !/^(and|or|of|in|on|at|the|a|an|to|for|with|&|by)$/i.test(w));
  return words.length > 0 && words.filter((w) => /^[A-Z0-9]/.test(w)).length / words.length >= 0.75;
}

const fixText = (t: string) => {
  const s = space(t.replace(SHORTCODE, ""));
  return ELLIPSIS.test(s) ? untruncate(s) || s.replace(ELLIPSIS, ".") : s;
};

const CTA_HEADING = /^(begin|start|book|contact|ready)\b/i;

const fixHeading =(h: string) =>
  titleCase(space(h).replace(/\s*[|:–-]\s*(private yoga bali|adda yoga.*)$/i, "").replace(/\s*:\s*$/, ""));

/** Final presentation clean-up for imported copy. */
export function tidy(item: Item): Item {
  const sections = item.sections
    .map((s) => {
      let bullets = s.bullets.map(fixBullet).filter((b): b is string => !!b);
      // a heading-like last bullet belongs to the next section, not this list
      while (bullets.length && looksLikeHeading(bullets[bullets.length - 1])) bullets = bullets.slice(0, -1);
      bullets = [...new Set(bullets)];
      return { ...s, heading: fixHeading(s.heading), bullets, text: fixText(s.text) };
    })
    // headless bullet-only blocks are usually internal link lists from the old theme
    .filter((s) => s.heading && (s.text || s.bullets.length))
    // a heading with a single stray bullet and no copy is a broken import fragment
    .filter((s) => s.text || s.bullets.length > 1 || s.image)
    // "Begin your journey today" blocks duplicate the page's closing CTA banner, minus a button
    .filter((s) => !(CTA_HEADING.test(s.heading) && !s.bullets.length && s.text.length < 400));
  return {
    ...item,
    title: cleanTitle(item.title),
    intro: fixText(item.intro),
    sections,
    faqs: item.faqs.map((f) => ({ q: space(f.q), a: fixText(f.a) })),
  };
}

/** Meta description: no shortcodes, no glued-in title, no ellipsis, <= max chars. */
export function metaDescription(item: Item, max = 160): string {
  const sources = [item.seoDescription, item.intro, ...item.sections.map((s) => s.text)].filter(Boolean);
  // prefer whole sentences from any source; a clause-cut description is the fallback
  let fallback = "";
  for (const src of sources) {
    const [d, whole] = describe(item, src, max);
    if (whole && d.length >= 70) return d;
    if (!fallback && d.length >= 50) fallback = d;
  }
  return fallback || describe(item, sources[0] ?? "", max)[0];
}

function describe(item: Item, src: string, max: number): [string, boolean] {
  let s = space(src.replace(SHORTCODE, " ")).replace(/([?!]) (\p{Ll})/gu, (_m, p: string, c: string) => `${p} ${c.toUpperCase()}`);
  // the importer often prefixes the page title to the description
  for (const t of [item.title, item.seoTitle].filter(Boolean)) {
    const tt = space(t);
    if (tt.length > 8 && s.toLowerCase().startsWith(tt.toLowerCase())) s = s.slice(tt.length).trim();
  }
  s = s.replace(ELLIPSIS, "").trim();
  if (s.length <= max && /[.!?]$/.test(s)) return [s, true];
  const sentences = s.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const p of sentences) {
    if ((out + p).trim().length > max) break;
    out += p;
  }
  out = out.trim();
  if (out.length >= 70) return [out, true];
  const cut = s.slice(0, max - 1).replace(/\s+\S*$/, "");
  return [finish(cutToBreak(cut + "…") || cut), false];
}

/** Keep whole sentences up to `max` chars; otherwise end cleanly at a clause break. */
function clip(s: string, max: number) {
  if (s.length <= max) return s;
  const parts = s.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const p of parts) {
    if ((out + p).length > max) break;
    out += p;
  }
  return out.trim() || cutToBreak(s.slice(0, max).replace(/\s+\S*$/, "") + "…");
}

export function cleanTitle(t: string) {
  // "Private Yoga Bali | Mobile Private yoga experience in all Bali" -> first part
  const first = t.split(/\s[|–]\s|\s:\s/)[0].trim();
  return titleCase(first.length > 8 ? first : t);
}

const SMALL = /^(a|an|and|as|at|but|by|for|in|of|on|or|the|to|with|from|into|vs\.?|via)$/i;

/** Consistent headline case: capitalise words, keep small words low, never touch acronyms. */
function headlineCase(s: string) {
  return titleCase(s)
    .split(" ")
    .map((w, i, all) => {
      if (/^adda$/i.test(w)) return "ADDA";
      if (i > 0 && SMALL.test(w) && !/[:?!]$/.test(all[i - 1])) return w.toLowerCase();
      return w.replace(/^([‘'"“(]?)(\p{Ll})/u, (_m, q: string, c: string) => q + c.toUpperCase());
    })
    .join(" ");
}

/**
 * Human headline for H1s, cards, breadcrumbs and related grids (never the SEO <title>):
 * drops keyword tails ("… / Natural Eyes Sand Bags Rental", "(full moon bali 2025)").
 */
export function displayTitle(item: Item): string {
  let t = space(item.title.replace(/\s+\.\s+/g, " / "))
    .replace(/\b1\s*\/\s*1\b/g, "1:1")
    .replace(/\b1 on 1\b/gi, "1:1");
  // "[ With Candlelights )" -> "with Candlelight"
  t = t.replace(/\s*[[(]\s*(with [^\])]+?)\s*[\])]\s*/gi, (_m, w: string) => " " + w.replace(/lights\b/i, "light") + " ");
  t = t.replace(/(\w)-\s+with\b/gi, "$1 with").replace(/\bcandlelights\b/gi, "Candlelight");
  // parenthetical keyword tails
  t = t.replace(/\s*\([^)]*\)\s*$/, "").replace(/\s*\[[^\]]*\]\s*$/, "");
  // keep the first meaningful part of "A . B", "A / B", "A | B", "A – B"
  const parts = t.split(/\s+(?:\.|\/|\||–|—|-)\s+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1) t = parts.find((p) => p.split(" ").length >= 2 && p.length > 8) ?? parts[0];
  // "Best Women Circles Events Bali" -> "Women Circles Events Bali"
  t = t.replace(/^(best|top)\s+(?=\S+\s+\S+)/i, "");
  t = t
    .replace(/\bWomen Circles?\b(\s+Events?)?/i, "Women's Circles")
    .replace(/\s+Indonesia$/i, "")
    .replace(/\b(circles|events?|classes|ceremonies)\s+bali$/i, "$1 in Bali");
  t = t.replace(/\s{2,}/g, " ").replace(/[\s.,:;–—-]+$/, "").trim();
  return headlineCase(t || cleanTitle(item.title));
}

/** Names that stay capitalised in sentence case. */
const PROPER =
  /^(Bali|Balinese|Canggu|Ubud|Seminyak|Uluwatu|Sanur|Kuta|Jimbaran|Nusa|Dua|Penida|Berawa|Pererenan|Seseh|Kerobokan|Legian|Umalas|Tabanan|Indonesia|Indonesian|Asia|Reiki|Pilates|Kundalini|Hatha|Vinyasa|Yin|Yang|Ashtanga|Melukat|Tibetan|Tai|Chi|Qi|Gong|QiGong|Sanskrit|Ayurveda|Ayurvedic|Savasana|Pranayama|Nidra|Kirtan|Wim|Hof|Barre|Aqua|Vipassana|Zen|Buddhist|Hindu|English|I)$/;

/** "WHY CHOOSE PERSONALISED YOGA BALI…" / "Why Choose Personalised Yoga Bali…" -> "Why choose personalised yoga Bali…" */
export function sentenceCase(s: string): string {
  const src = s === s.toUpperCase() ? titleCase(s) : s;
  return src
    .split(" ")
    .map((w, i, all) => {
      const bare = w.replace(/^[‘'"“(]+|[’'"”),.:;!?]+$/g, "");
      if (i === 0 || /[.:?!]$/.test(all[i - 1] ?? "")) return w;
      if (/^ADDA$/i.test(bare)) return w.replace(/adda/i, "ADDA");
      if (/^YOGA$/.test(bare) && /^ADDA$/i.test(all[i - 1] ?? "")) return w;
      if (PROPER.test(bare) || (/[A-Z].*[A-Z0-9]/.test(bare) && bare.length <= 5) || /\d/.test(bare)) return w;
      return w.toLowerCase();
    })
    .join(" ");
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
