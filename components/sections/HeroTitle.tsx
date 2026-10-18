"use client";

import { motion } from "motion/react";
import clsx from "clsx";

type Props = { text: string; emphasis?: string; className?: string; as?: "h1" | "h2" };

/**
 * Display headline in the logo's voice: light uppercase with an emphasised
 * tail in semibold. Words rise in from a mask on mount.
 */
export function HeroTitle({ text, emphasis, className, as = "h1" }: Props) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = [
    ...text.split(" ").filter(Boolean).map((w) => ({ w, strong: false })),
    ...(emphasis ? emphasis.split(" ").map((w) => ({ w, strong: true })) : []),
  ];
  return (
    <Tag
      className={clsx("display text-white", className)}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
    >
      {words.map(({ w, strong }, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={clsx("inline-block", strong && "font-semibold")}
            variants={{
              hidden: { y: "105%" },
              show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
