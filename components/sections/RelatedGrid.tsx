import { CardLink } from "@/components/sections/CardLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cleanTitle, type Item } from "@/lib/content";

export function RelatedGrid({ items, title = "You may also", emphasis = "like" }: { items: Item[]; title?: string; emphasis?: string }) {
  if (items.length < 3) return null;
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <Reveal className="mb-7">
          <h2 className="h-section">
            {title} <strong>{emphasis}</strong>
          </h2>
        </Reveal>
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {items.slice(0, 3).map((r) => (
            <RevealItem key={r.slug}>
              <CardLink
                href={r.kind === "event" ? `/events/${r.slug}/` : `/${r.slug}/`}
                title={cleanTitle(r.title)}
                image={r.image}
                ratio="aspect-[4/3]"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
