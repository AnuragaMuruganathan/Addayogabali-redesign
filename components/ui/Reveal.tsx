import type { CSSProperties, HTMLAttributes } from "react";

type DivProps = HTMLAttributes<HTMLDivElement>;

/*
 * Server-rendered reveal wrappers. Content is visible in the HTML; the hidden start
 * state only applies once the inline head script has set `html.js`, and
 * <RevealObserver> adds `.is-in` when each block scrolls into view (see globals.css).
 */

/** Fade-and-rise once when scrolled into view. */
export function Reveal({ delay = 0, y = 24, style, ...rest }: DivProps & { delay?: number; y?: number }) {
  return <div data-reveal="" style={{ "--rd": `${delay}s`, "--ry": `${y}px`, ...style } as CSSProperties} {...rest} />;
}

/** Staggers direct children marked with <RevealItem>. */
export function RevealGroup({ stagger = 0.08, style, ...rest }: DivProps & { stagger?: number }) {
  return <div data-reveal-group="" style={{ "--rs": `${stagger}s`, ...style } as CSSProperties} {...rest} />;
}

export function RevealItem(props: DivProps) {
  return <div data-reveal-item="" {...props} />;
}
