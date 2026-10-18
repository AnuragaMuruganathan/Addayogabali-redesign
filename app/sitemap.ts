import type { MetadataRoute } from "next";
import { CUSTOM_ROUTES, allItems, events, slugRouteItems } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const custom = [...CUSTOM_ROUTES].map((s) => ({
    url: s === "home" ? `${site.url}/` : `${site.url}/${s}/`,
    lastModified: now,
    priority: s === "home" ? 1 : 0.8,
  }));
  const dated = new Map(allItems().map((i) => [i.slug, i.date]));
  const pages = slugRouteItems().map((i) => ({
    url: `${site.url}/${i.slug}/`,
    lastModified: dated.get(i.slug) ? new Date(dated.get(i.slug)!) : now,
    priority: i.kind === "post" ? 0.5 : 0.7,
  }));
  const evs = events().map((e) => ({ url: `${site.url}/events/${e.slug}/`, lastModified: now, priority: 0.6 }));
  return [...custom, ...pages, ...evs];
}
