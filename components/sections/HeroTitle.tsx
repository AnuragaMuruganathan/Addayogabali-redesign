import { Fragment, type CSSProperties } from "react";
import clsx from "clsx";

type Props = { text: string; emphasis?: string; className?: string; as?: "h1" | "h2" };

/**
 * Display headline in the logo's voice: light uppercase with an emphasised
 * tail in semibold. Words rise in from a mask with a CSS animation, so the
 * heading is in the server HTML and never waits for JavaScript.
 */
export function HeroTitle({ text, emphasis, className, as: Tag = "h1" }: Props) {
  const words = [
    ...text.split(" ").filter(Boolean).map((w) => ({ w, strong: false })),
    ...(emphasis ? emphasis.split(" ").filter(Boolean).map((w) => ({ w, strong: true })) : []),
  ];
  return (
    <Tag className={clsx("display text-white", className)}>
      {words.map(({ w, strong }, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span className={clsx("hero-word inline-block", strong && "font-semibold")} style={{ "--i": i } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
