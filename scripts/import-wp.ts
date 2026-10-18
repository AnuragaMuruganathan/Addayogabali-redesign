/**
 * Imports content from the live WordPress site (addayogabali.com) into
 * condensed JSON under /content and optimized images under /public/media.
 *
 *   npx tsx scripts/import-wp.ts            # uses .cache when present
 *   npx tsx scripts/import-wp.ts --refresh  # re-fetch everything
 */
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ORIGIN = "https://addayogabali.com";
const ROOT = path.resolve(__dirname, "..");
const CACHE = path.join(ROOT, ".cache");
const IMG_CACHE = path.join(CACHE, "img");
const MEDIA_OUT = path.join(ROOT, "public", "media");
const CONTENT_OUT = path.join(ROOT, "content");
const REFRESH = process.argv.includes("--refresh");
const UA = { "User-Agent": "Mozilla/5.0 (ADDA content import)" };

const FIELDS =
  "id,slug,link,title,content,excerpt,date,modified,featured_media,parent,yoast_head_json";

/** WooCommerce / theme demo pages that are not ported (redirected instead). */
const SKIP_SLUGS = new Set([
  "checkout",
  "my-account",
  "my-account-2",
  "author-page",
  "shop",
  "newsletter",
  "image-credits",
  "our-yoga-teachers",
  "private-yoga-classes",
]);

const EVENT_SLUGS = [
  "full-moon-ceremonies-in-bali-full-moon-bali-2025",
  "full-moon-sound-healing-in-bali-at-adda-yoga-canggu",
  "somatic-breathwork-and-reiki-events-bali-indonesia",
  "best-women-circles-events-bali-women-circles-canggu",
  "full-moon-meditation-and-yin-yoga-with-candlelights",
  "lights-and-shade-meditation-and-yin-yoga-with-candlelights",
  "spiritual-events-bali",
  "ecstatic-dance-bali",
  "kundalini-activation-process-bali-kap-events-canggu",
  "best-kirtan-events-bali-kirtan-music-in-canggu",
  "sound-healing-bali-private-sound-healing-bali-private-sound-bath-bali",
  "breathwork-or-pranayama-bali",
  "best-cacao-ceremony-in-bali-sacred-experience-in-canggu",
];

/** Images used directly by the hand-built homepage and layout. */
const EXTRA_IMAGES = [
  "/wp-content/uploads/2025/11/adda-yoga-logo.webp",
  "/wp-content/uploads/2025/12/lotus-white-transparent.png",
  "/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-14-at-06.44.25_b029b75a.jpg",
  "/wp-content/uploads/2024/12/Screenshot-2024-12-08-at-10.46.48 am.png",
  "/wp-content/uploads/2025/12/home_page_extracted_p1_2.png",
  "/wp-content/uploads/2025/12/home_page_extracted_p2_1.png",
  "/wp-content/uploads/2025/12/home_page_extracted_p4_1.png",
  "/wp-content/uploads/2025/06/testimonials-1.webp",
  "/wp-content/uploads/2025/06/testimonials-5.webp",
  "/wp-content/uploads/2025/06/testimonials-6.webp",
  "/wp-content/uploads/2025/12/unnamed.png",
  "/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-25-at-7.45.33-AM.jpeg",
  "/wp-content/uploads/2025/03/vinyasa-yoga-canggu.jpg",
  "/wp-content/uploads/2025/11/YM_Private_square.webp",
  "/wp-content/uploads/2025/11/Private-Yoga-Bali.pdf-9.png",
  "/wp-content/uploads/2025/11/unnamed-1.jpg",
  "/wp-content/uploads/2025/11/unnamed-3.jpg",
  "/wp-content/uploads/2025/07/48642f3609304be604ae0f3efe95062d.jpg",
  "/wp-content/uploads/2025/07/66-home-3-8-tablet.webp",
  "/wp-content/uploads/2024/01/Pilates-versus-Yoga.png",
  "/wp-content/uploads/2026/02/rys-200.webp",
  // teacher portraits (our-yoga-teachers-in-bali)
  ...[
    "231756",
    "231852",
    "231942",
    "232026",
    "232116",
    "235343",
    "235437",
    "235510",
    "235543",
    "235609",
    "235635",
    "235656",
  ].map((t) => `/wp-content/uploads/2026/02/Screenshot-2026-02-11-${t}.png`),
];

const MAX_IMAGES_PER_ITEM = 10;
/** Logos, badges, QR codes and theme demo files are never used as content photos. */
const DECORATIVE = /lotus-white|logo|qr|barcode|rys-?\d|yoga-?alliance|66-home|screenshot|icon|favicon|testimonials-\d|placeholder/i;
const MAX_WIDTH = 1920;

// ---------------------------------------------------------------- types

export type Img = { src: string; w: number; h: number; alt: string };
type Section = { heading: string; text: string; bullets: string[]; image?: string };
type Faq = { q: string; a: string };
type Item = {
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

// ---------------------------------------------------------------- utils

fs.mkdirSync(CACHE, { recursive: true });
fs.mkdirSync(IMG_CACHE, { recursive: true });
fs.mkdirSync(MEDIA_OUT, { recursive: true });
fs.mkdirSync(CONTENT_OUT, { recursive: true });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url: string, tries = 3): Promise<string | null> {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: UA });
      if (res.ok) return await res.text();
      if (res.status === 404 || res.status === 400) return null;
    } catch {
      /* retry */
    }
    await sleep(800 * (i + 1));
  }
  return null;
}

async function cached(name: string, url: string): Promise<string | null> {
  const file = path.join(CACHE, name);
  if (!REFRESH && fs.existsSync(file) && fs.statSync(file).size > 100) {
    return fs.readFileSync(file, "utf8");
  }
  const body = await fetchText(url);
  if (body) fs.writeFileSync(file, body);
  return body;
}

async function pool<T, R>(items: T[], size: number, fn: (t: T) => Promise<R>) {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    }),
  );
  return out;
}

const clean = (s: string) =>
  s
    .replace(/\[\/?[a-z_]+[^\]]*\]/gi, " ")
    .replace(/[\p{Extended_Pictographic}\u200b-\u200d\ufe0f\u2060]/gu, "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Trim to whole sentences within `max` characters. */
function sentences(text: string, max: number) {
  if (text.length <= max) return text;
  const parts = text.match(/[^.!?]+[.!?]+["')\]]*\s*/g) ?? [text];
  let out = "";
  for (const p of parts) {
    if ((out + p).length > max) break;
    out += p;
  }
  if (!out) {
    out = text.slice(0, max).replace(/\s+\S*$/, "") + "…";
  }
  return out.trim();
}

const JUNK = /^(read more|book now|contact us|learn more|click here|see more|whatsapp|call us|book|more|next|prev|previous|share|\d+|&nbsp;)$/i;

function decodeEntities(s: string) {
  return cheerio.load(`<i>${s}</i>`)("i").text();
}

/** Map a WP upload URL to the original (un-resized) path. */
function originalUploadPath(u: string): string | null {
  try {
    const url = new URL(u, ORIGIN);
    if (!url.hostname.endsWith("addayogabali.com")) return null;
    const p = decodeURIComponent(url.pathname);
    if (!p.startsWith("/wp-content/uploads/")) return null;
    if (/\.(svg|gif)$/i.test(p)) return null;
    if (/\/elementor\/|\/woocommerce|placeholder/i.test(p)) return null;
    if (DECORATIVE.test(p)) return null;
    return p.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]+$)/i, "").replace(/-scaled(?=\.[a-z]+$)/i, "");
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- images

const imageRegistry = new Map<string, Img>(); // original upload path -> output
const wanted = new Set<string>();

function localName(orig: string) {
  // /wp-content/uploads/2025/12/foo bar.png -> /media/2025/12/foo-bar.webp
  const rel = orig.replace(/^\/wp-content\/uploads\//, "");
  const dir = path.posix.dirname(rel);
  const base = path.posix
    .basename(rel)
    .replace(/\.[a-z0-9]+$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `/media/${dir}/${base}.webp`;
}

async function processImage(orig: string): Promise<Img | null> {
  const out = localName(orig);
  const outFile = path.join(ROOT, "public", out);
  const rawFile = path.join(IMG_CACHE, orig.replace(/[^a-z0-9.]+/gi, "_"));
  try {
    if (!fs.existsSync(rawFile)) {
      const res = await fetch(ORIGIN + encodeURI(orig), { headers: UA });
      if (!res.ok) return null;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 2000) return null;
      fs.writeFileSync(rawFile, buf);
    }
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    if (!fs.existsSync(outFile)) {
      await sharp(rawFile, { failOn: "none" })
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(outFile);
    }
    const meta = await sharp(outFile).metadata();
    if (!meta.width || !meta.height) return null;
    // tiny icons / spacers are not useful as content imagery
    if (meta.width < 240 && !/logo|testimonial/i.test(orig)) return null;
    return { src: out, w: meta.width, h: meta.height, alt: "" };
  } catch (e) {
    console.warn("  ! image failed", orig, (e as Error).message);
    return null;
  }
}

// ---------------------------------------------------------------- media id lookup

const mediaById = new Map<number, { url: string; alt: string }>();

async function resolveMediaIds(ids: number[]) {
  const missing = [...new Set(ids)].filter((id) => id && !mediaById.has(id));
  for (let i = 0; i < missing.length; i += 100) {
    const chunk = missing.slice(i, i + 100);
    const body = await cached(
      `media-${chunk[0]}-${chunk.length}.json`,
      `${ORIGIN}/wp-json/wp/v2/media?per_page=100&include=${chunk.join(",")}&_fields=id,source_url,alt_text`,
    );
    if (!body) continue;
    try {
      for (const m of JSON.parse(body)) mediaById.set(m.id, { url: m.source_url, alt: m.alt_text ?? "" });
    } catch {
      /* ignore */
    }
  }
}

// ---------------------------------------------------------------- parsing

type Raw = {
  slug: string;
  kind: Item["kind"];
  title: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  featured?: number;
  featuredUrl?: string;
  html: string;
};

type Parsed = Omit<Item, "image" | "gallery"> & { imageRefs: string[]; featuredRef?: string };

function parse(raw: Raw): Parsed {
  let html = raw.html;
  // WPBakery images referenced by attachment id -> placeholder <img>
  html = html.replace(/\[vc_single_image[^\]]*?image=(?:&#8221;|&#8243;|"|')?(\d+)[^\]]*\]/g, (_m, id) => `<img data-wpid="${id}">`);
  html = html.replace(/\[vc_gallery[^\]]*?images=(?:&#8221;|&#8243;|"|')?([\d,]+)[^\]]*\]/g, (_m, ids: string) =>
    ids.split(",").map((id) => `<img data-wpid="${id}">`).join(""),
  );
  const $ = cheerio.load(html);
  $("script,style,noscript,svg,form,iframe,button,.screen-reader-text,.elementor-counter,.elementor-widget-google_maps").remove();

  // FAQs from toggle / accordion widgets
  const faqs: Faq[] = [];
  const pushFaq = (q: string, a: string) => {
    q = clean(q);
    a = clean(a);
    if (q.length > 6 && a.length > 10 && !faqs.some((f) => f.q === q)) faqs.push({ q, a: sentences(a, 320) });
  };
  $(".elementor-widget-cmsmasters-toggles__item").each((_, el) => {
    pushFaq(
      $(el).find(".elementor-widget-cmsmasters-toggles__title-text").first().text(),
      $(el).find(".elementor-widget-cmsmasters-toggles__content").first().text(),
    );
    $(el).remove();
  });
  $(".vc_toggle").each((_, el) => {
    pushFaq($(el).find(".vc_toggle_title").first().text(), $(el).find(".vc_toggle_content").first().text());
    $(el).remove();
  });
  $(".elementor-accordion-item, details").each((_, el) => {
    pushFaq(
      $(el).find(".elementor-tab-title, summary").first().text(),
      $(el).find(".elementor-tab-content").first().text() || $(el).children().not("summary").text(),
    );
    $(el).remove();
  });

  // walk content in document order
  type Tok = { t: "h" | "sub" | "p" | "li" | "img"; text: string; level?: number; src?: string };
  const toks: Tok[] = [];
  const seen = new Set<string>();
  const walk = (node: AnyNode) => {
    if (node.type !== "tag") return;
    const el = $(node);
    const tag = node.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) {
      const text = clean(el.text());
      const level = Number(tag[1]);
      if (text && !seen.has("h" + text)) {
        seen.add("h" + text);
        toks.push({ t: level <= 3 ? "h" : "sub", text, level });
      }
      return;
    }
    if (tag === "img") {
      const id = el.attr("data-wpid");
      let src = id ? `wpid:${id}` : "";
      if (!src) {
        const srcset = el.attr("data-srcset") || el.attr("srcset") || "";
        const big = srcset
          .split(",")
          .map((s) => s.trim().split(/\s+/))
          .filter((p) => p[0])
          .sort((a, b) => parseInt(b[1] || "0") - parseInt(a[1] || "0"))[0]?.[0];
        src = el.attr("data-src") || el.attr("data-lazy-src") || big || el.attr("src") || "";
      }
      if (src && !src.startsWith("data:")) toks.push({ t: "img", text: el.attr("alt") || "", src });
      return;
    }
    if (tag === "li") {
      const text = clean(el.text());
      if (text && !seen.has("l" + text)) {
        seen.add("l" + text);
        toks.push({ t: "li", text });
      }
      el.find("img").each((_, i) => walk(i));
      return;
    }
    if (tag === "p") {
      const text = clean(el.text());
      if (text && !JUNK.test(text) && !seen.has("p" + text)) {
        seen.add("p" + text);
        toks.push({ t: "p", text });
      }
      el.find("img").each((_, i) => walk(i));
      return;
    }
    // Elementor text editors sometimes hold bare text without <p>
    if (tag === "div" && el.hasClass("elementor-text-editor") && el.children("p,ul,ol,h1,h2,h3,h4,h5,h6").length === 0) {
      const text = clean(el.text());
      if (text && !seen.has("p" + text)) {
        seen.add("p" + text);
        toks.push({ t: "p", text });
      }
      return;
    }
    el.contents().each((_, c) => walk(c));
  };
  $.root()
    .contents()
    .each((_, c) => walk(c));

  // build sections
  const title = raw.title;
  const sections: Section[] = [];
  const imageRefs: string[] = [];
  let intro = "";
  let cur: (Section & { paras: string[] }) | null = null;
  let pendingSub: string | null = null;
  const flush = () => {
    if (!cur) return;
    if (pendingSub) {
      cur.bullets.push(pendingSub);
      pendingSub = null;
    }
    cur.text = sentences(cur.paras.join(" "), 260);
    if (cur.text || cur.bullets.length) {
      const { paras: _p, ...rest } = cur;
      sections.push({ ...rest, bullets: rest.bullets.slice(0, 6) });
    }
    cur = null;
  };
  for (const tok of toks) {
    if (tok.t === "img") {
      imageRefs.push(tok.src!);
      if (cur && !cur.image) cur.image = tok.src;
      continue;
    }
    if (tok.t === "h") {
      if (tok.level === 1 || tok.text.toLowerCase() === title.toLowerCase()) continue;
      flush();
      cur = { heading: tok.text, text: "", bullets: [], paras: [] };
      continue;
    }
    if (tok.t === "sub") {
      if (!cur) cur = { heading: "", text: "", bullets: [], paras: [] };
      if (pendingSub) cur.bullets.push(pendingSub);
      pendingSub = tok.text.replace(/[:.]$/, "");
      continue;
    }
    if (tok.t === "li") {
      if (!cur) cur = { heading: "", text: "", bullets: [], paras: [] };
      // Elementor sometimes glues several labels into one item ("CommunityMeditationYoga")
      if (/[a-z][A-Z][a-z]+[A-Z]/.test(tok.text) && tok.text.split(" ").length < 4) continue;
      cur.bullets.push(sentences(tok.text, 110));
      continue;
    }
    // paragraph
    if (!cur) {
      if (!intro && tok.text.split(" ").length > 6) intro = sentences(tok.text, 220);
      continue;
    }
    if (pendingSub) {
      cur.bullets.push(`${pendingSub} — ${sentences(tok.text, 90)}`);
      pendingSub = null;
      continue;
    }
    if (cur.paras.join(" ").length < 400) cur.paras.push(tok.text);
  }
  flush();

  // headings that look like questions with an answer become FAQs
  const kept: Section[] = [];
  for (const s of sections) {
    if (s.heading.endsWith("?") && s.text && !s.bullets.length && faqs.length < 12) {
      pushFaq(s.heading, s.text);
      continue;
    }
    if (/^(faq|frequently asked)/i.test(s.heading) && !s.text && !s.bullets.length) continue;
    kept.push(s);
  }
  if (!intro) intro = sentences(raw.seoDescription || kept[0]?.text || "", 220);

  return {
    slug: raw.slug,
    kind: raw.kind,
    title,
    seoTitle: raw.seoTitle,
    seoDescription: raw.seoDescription,
    date: raw.date,
    intro,
    sections: kept.slice(0, 8),
    faqs: faqs.slice(0, 10),
    imageRefs,
    featuredRef: raw.featured ? `wpid:${raw.featured}` : raw.featuredUrl,
  };
}

// ---------------------------------------------------------------- load sources

type WpRow = {
  slug: string;
  date: string;
  featured_media?: number;
  title?: { rendered: string };
  content?: { rendered: string };
  yoast_head_json?: { title?: string; description?: string; og_description?: string; og_image?: { url: string }[] };
};

function fromRest(row: WpRow, kind: "page" | "post"): Raw {
  const y = row.yoast_head_json ?? {};
  return {
    slug: row.slug,
    kind,
    title: clean(decodeEntities(row.title?.rendered ?? row.slug)),
    seoTitle: clean(decodeEntities(y.title ?? row.title?.rendered ?? "")),
    seoDescription: clean(decodeEntities(y.description ?? y.og_description ?? "")),
    date: row.date,
    featured: row.featured_media || undefined,
    featuredUrl: y.og_image?.[0]?.url,
    html: row.content?.rendered ?? "",
  };
}

async function loadRest(type: "pages" | "posts") {
  const rows: WpRow[] = [];
  // fetch per page; fall back to single items when a batch fails to render server-side
  for (let page = 1; page < 10; page++) {
    const body = await cached(`${type}-p${page}.json`, `${ORIGIN}/wp-json/wp/v2/${type}?per_page=50&page=${page}&_fields=${FIELDS}`);
    let batch: WpRow[] | null = null;
    try {
      batch = body ? JSON.parse(body) : null;
    } catch {
      batch = null;
    }
    if (Array.isArray(batch)) {
      rows.push(...batch);
      if (batch.length < 50) break;
      continue;
    }
    // batch broke: fetch one at a time
    let any = false;
    for (let o = (page - 1) * 50; o < page * 50; o++) {
      const one = await cached(`${type}-o${o}.json`, `${ORIGIN}/wp-json/wp/v2/${type}?per_page=1&offset=${o}&_fields=${FIELDS}`);
      try {
        const arr = one ? JSON.parse(one) : null;
        if (Array.isArray(arr) && arr.length) {
          rows.push(...arr);
          any = true;
        } else if (Array.isArray(arr)) break;
      } catch {
        console.warn(`  ! ${type} offset ${o} failed to render on server, skipped`);
      }
    }
    if (!any) break;
  }
  return rows;
}

async function loadEvents(): Promise<Raw[]> {
  const out: Raw[] = [];
  for (const slug of EVENT_SLUGS) {
    const html = await cached(`event-${slug}.html`, `${ORIGIN}/events/${slug}/`);
    if (!html) continue;
    const $ = cheerio.load(html);
    const content = $(".entry-content").first().html() ?? "";
    out.push({
      slug,
      kind: "event",
      title: clean($("h1").first().text() || $('meta[property="og:title"]').attr("content") || slug),
      seoTitle: clean($("title").first().text()),
      seoDescription: clean($('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || ""),
      date: $('meta[property="article:modified_time"]').attr("content") || "",
      featuredUrl: $('meta[property="og:image"]').attr("content"),
      html: content,
    });
  }
  return out;
}

// ---------------------------------------------------------------- main

async function main() {
  console.log("Loading pages…");
  const pages = (await loadRest("pages")).filter((r) => r.slug && !SKIP_SLUGS.has(r.slug));
  console.log(`  ${pages.length} pages`);
  console.log("Loading posts…");
  const posts = await loadRest("posts");
  console.log(`  ${posts.length} posts`);
  console.log("Loading events…");
  const events = await loadEvents();
  console.log(`  ${events.length} events`);

  const raws: Raw[] = [
    ...pages.map((r) => fromRest(r, "page")),
    ...posts.map((r) => fromRest(r, "post")),
    ...events,
  ];
  const parsed = raws.map(parse);

  // resolve attachment ids
  const ids: number[] = [];
  for (const p of parsed) {
    for (const r of [...p.imageRefs, p.featuredRef ?? ""]) if (r.startsWith("wpid:")) ids.push(Number(r.slice(5)));
  }
  console.log(`Resolving ${new Set(ids).size} attachment ids…`);
  await resolveMediaIds(ids);

  const toOrig = (ref?: string): string | null => {
    if (!ref) return null;
    if (ref.startsWith("wpid:")) {
      const m = mediaById.get(Number(ref.slice(5)));
      return m ? originalUploadPath(m.url) : null;
    }
    return originalUploadPath(ref);
  };

  // decide image set per item
  const plan = parsed.map((p) => {
    const feat = toOrig(p.featuredRef);
    const content = [...new Set(p.imageRefs.map(toOrig).filter(Boolean) as string[])].slice(0, MAX_IMAGES_PER_ITEM);
    const all = [...new Set([feat, ...content].filter(Boolean) as string[])];
    all.forEach((a) => wanted.add(a));
    return { p, feat, content };
  });
  EXTRA_IMAGES.forEach((e) => wanted.add(e));

  console.log(`Processing ${wanted.size} images…`);
  let done = 0;
  await pool([...wanted], 6, async (orig) => {
    const img = await processImage(orig);
    if (img) imageRegistry.set(orig, img);
    if (++done % 50 === 0) console.log(`  ${done}/${wanted.size}`);
  });

  const local = (orig: string | null) => (orig ? imageRegistry.get(orig)?.src : undefined);

  const items: Item[] = plan.map(({ p, feat, content }) => {
    const gallery = content.map(local).filter(Boolean) as string[];
    const image = local(feat) ?? gallery[0];
    const sections = p.sections.map((s) => {
      const img = s.image ? local(toOrig(s.image)) : undefined;
      return img ? { ...s, image: img } : { heading: s.heading, text: s.text, bullets: s.bullets };
    });
    const { imageRefs: _i, featuredRef: _f, ...rest } = p;
    return { ...rest, sections, image, gallery: gallery.filter((g) => g !== image) };
  });

  const images: Record<string, Img> = {};
  for (const img of imageRegistry.values()) images[img.src] = img;
  const extras: Record<string, string> = {};
  for (const e of EXTRA_IMAGES) {
    const l = local(e);
    if (l) extras[e] = l;
  }

  fs.writeFileSync(path.join(CONTENT_OUT, "items.json"), JSON.stringify(items, null, 1));
  fs.writeFileSync(path.join(CONTENT_OUT, "images.json"), JSON.stringify(images, null, 1));
  fs.writeFileSync(path.join(CONTENT_OUT, "extra-images.json"), JSON.stringify(extras, null, 1));
  console.log(
    `Done: ${items.length} items (${items.filter((i) => i.kind === "page").length} pages, ${
      items.filter((i) => i.kind === "post").length
    } posts, ${items.filter((i) => i.kind === "event").length} events), ${imageRegistry.size} images.`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
