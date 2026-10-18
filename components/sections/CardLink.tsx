import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = { href: string; title: string; image?: string; meta?: string; text?: string; ratio?: string };

/** Image card with title over a gradient — used for related pages, posts and events. */
export function CardLink({ href, title, image, meta, text, ratio = "aspect-[4/5]" }: Props) {
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-md bg-charcoal ${ratio}`}>
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover opacity-90 transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 via-45% to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        {meta && <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/70">{meta}</p>}
        <h3 className="mt-2 text-[19px] font-semibold leading-snug text-white">{title}</h3>
        {text && <p className="mt-2 line-clamp-2 text-[14px] text-white/75">{text}</p>}
      </div>
      <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ArrowUpRight aria-hidden className="size-4" />
      </span>
    </Link>
  );
}
