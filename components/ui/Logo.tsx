import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type Props = {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string | null;
  /** Preload the mark; only the header logo needs this. */
  priority?: boolean;
};

const sizes = {
  sm: { mark: 34, word: "text-[15px]", tag: "text-[9px]" },
  md: { mark: 42, word: "text-[18px]", tag: "text-[10px]" },
  lg: { mark: 92, word: "text-[34px]", tag: "text-[13px]" },
};

/** Original ADDA mark + wordmark set in Montserrat (the logo typeface). */
export function Logo({ tone = "dark", size = "md", className, href = "/", priority = false }: Props) {
  const s = sizes[size];
  const inner = (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <Image
        src={tone === "dark" ? "/brand/mark-dark.png" : "/brand/mark-light.png"}
        alt=""
        width={s.mark}
        height={Math.round(s.mark * (340 / 380))}
        priority={priority}
        className="shrink-0"
      />
      <span className={clsx("flex flex-col whitespace-nowrap leading-none", tone === "dark" ? "text-ink" : "text-white")}>
        <span className={clsx("font-semibold tracking-[0.04em]", s.word)}>ADDA YOGA</span>
        <span className={clsx("mt-[0.4em] font-normal tracking-[0.18em] opacity-85", s.tag)}>YOGA STUDIO BALI</span>
      </span>
    </span>
  );
  if (href === null) return inner;
  return (
    <Link href={href} aria-label="ADDA Yoga Studio Bali, home" className="inline-flex">
      {inner}
    </Link>
  );
}
