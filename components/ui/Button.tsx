import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

type Variant = "solid" | "light" | "outline" | "outline-light" | "ghost";

const styles: Record<Variant, string> = {
  solid: "bg-charcoal text-white hover:bg-ink",
  light: "bg-white text-ink hover:bg-mist",
  outline: "border border-charcoal/30 text-ink hover:border-charcoal hover:bg-charcoal hover:text-white",
  "outline-light": "border border-white/40 text-white hover:bg-white hover:text-ink",
  ghost: "text-ink hover:text-accent-deep px-0!",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function Button({ href, children, variant = "solid", className, arrow = true, external }: Props) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const cls = clsx(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
    styles[variant],
    variant !== "ghost" && "max-sm:w-full",
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  if (isExternal)
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
