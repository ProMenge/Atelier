import Image from "next/image";
import { img, type ImageId } from "@/lib/images";

type Props = {
  id: ImageId;
  /** CSS aspect-ratio of the frame, e.g. "3 / 2". The image covers it. */
  ratio: string;
  /** Optional ratio from 768 px up (e.g. a wide hero that is taller on phones). */
  mdRatio?: string;
  /** Required: the rendered width at each breakpoint, so Next serves the right file. */
  sizes: string;
  preload?: boolean;
  contain?: boolean;
  className?: string;
  /** Decorative thumbnails pass an empty alt. */
  decorative?: boolean;
};

export function Photo({ id, ratio, mdRatio, sizes, preload, contain, className = "", decorative }: Props) {
  const image = img(id);
  return (
    <div
      className={`relative aspect-(--r) overflow-hidden bg-rule md:aspect-(--r-md) ${className}`}
      style={{ ["--r" as string]: ratio, ["--r-md" as string]: mdRatio ?? ratio }}
    >
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        fill
        sizes={sizes}
        quality={75}
        preload={preload}
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        className={contain ? "object-contain bg-white" : "object-cover"}
      />
    </div>
  );
}
