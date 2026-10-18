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
      <div className="container-x grid gap-7 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-4">
          <h2 className="h-section lg:sticky lg:top-[calc(var(--header-h)+24px)]">
            {title} <strong>{emphasis}</strong>
          </h2>
        </Reveal>
        <div className="lg:col-span-8">
          <FaqAccordion items={items} columns={1} />
        </div>
      </div>
    </section>
  );
}
