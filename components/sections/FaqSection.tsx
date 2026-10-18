import { FaqAccordion, type FaqItem } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import clsx from "clsx";

export function FaqSection({
  items,
  title = "Questions,",
  emphasis = "answered",
  tone = "mist",
}: {
  items: FaqItem[];
  title?: string;
  emphasis?: string;
  tone?: "mist" | "white";
}) {
  if (!items.length) return null;
  return (
    <section className={clsx("section", tone === "mist" ? "bg-mist" : "bg-white")}>
      <div className="container-x">
        <Reveal>
          <h2 className="h-section mb-7">
            {title} <strong>{emphasis}</strong>
          </h2>
        </Reveal>
        <FaqAccordion items={items} columns={items.length > 4 ? 2 : 1} />
      </div>
    </section>
  );
}
