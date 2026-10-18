import Image from "next/image";
import clsx from "clsx";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/** Gapless bento of 3 or 5 photos (extra images are ignored, fewer than 3 renders nothing). */
export function Mosaic({ images, alts = [], className }: { images: string[]; alts?: string[]; className?: string }) {
  const list = images.length >= 5 ? images.slice(0, 5) : images.length >= 3 ? images.slice(0, 3) : [];
  if (!list.length) return null;
  const five = list.length === 5;
  return (
    <RevealGroup
      className={clsx(
        "grid gap-3 md:gap-4",
        five ? "grid-cols-2 md:h-[620px] md:grid-cols-4 md:grid-rows-2" : "grid-cols-2 md:h-[520px] md:grid-cols-3 md:grid-rows-2",
        className,
      )}
    >
      {list.map((src, i) => (
        <RevealItem
          key={src}
          className={clsx(
            "relative overflow-hidden rounded-md",
            i === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-square md:aspect-auto",
          )}
        >
          <Image
            src={src}
            alt={alts[i] ?? ""}
            fill
            sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
            className="object-cover transition-transform duration-[1.2s] ease-out-soft hover:scale-[1.04]"
          />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
