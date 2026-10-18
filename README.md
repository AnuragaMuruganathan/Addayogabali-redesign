# ADDA Yoga Bali — Next.js site

A redesign of addayogabali.com built with Next.js 15 (App Router), Tailwind CSS v4, Motion, GSAP and Lenis. Every page is generated statically, and every URL from the old site is kept.

## Commands

```bash
npm run dev                      # local development
npm run build && npm start       # production build and server
npx tsx scripts/import-wp.ts     # re-import content and images from WordPress (uses .cache)
npx tsx scripts/import-wp.ts --refresh   # re-import, ignoring the cache
```

## Structure

- `app/`: hand-built core pages, plus `[slug]` (about 230 imported pages and posts) and `events/[slug]`.
- `components/home`, `components/sections`, `components/templates`: page sections and the Landing and Article templates.
- `content/items.json`, `content/images.json`: condensed copy and image sizes produced by the import script.
- `public/media/`: the site's own images, converted to WebP at a maximum width of 1920px.
- `lib/site.ts`: contact details, navigation and the WhatsApp link builder.
- `lib/teachers.ts`, `lib/classes.ts`: hand-written content for the Teachers and Classes pages.

## Brand

- **Font:** Montserrat, the typeface used in the logo.
- **Colours** (from the original theme):
  - Charcoal `#2E3135`
  - Ink `#282A2C`
  - Off-white `#F2F2F2`
  - Slate `#73878B`
  - Accent `#04A0E3`
- **Logo mark:** cropped from the original logo, in `public/brand/`.

## Booking

The timetable embeds the studio's Momence schedule (host id `46852`). The "Purchase" links on the pricing page go to the matching Momence memberships.
