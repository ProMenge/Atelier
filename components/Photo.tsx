import Image from "next/image";
import { img, type Img, type ImageId } from "@/lib/images";

type Props = {
  /** A shipped image id, or an image object from the data layer. */
  image: ImageId | Img;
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
  /** MOTION #10 Cantilever: extend from this edge when it enters the screen. Never on preloaded (LCP) images. */
  reveal?: "left" | "right";
};

export function Photo({ image: source, ratio, mdRatio, sizes, preload, contain, className = "", decorative, reveal }: Props) {
  const image = typeof source === "string" ? img(source) : source;
  return (
    <div
      className={`relative aspect-(--r) overflow-hidden bg-rule md:aspect-(--r-md) ${className}`}
      style={{ ["--r" as string]: ratio, ["--r-md" as string]: mdRatio ?? ratio }}
      data-reveal={reveal && !preload ? reveal : undefined}
    >
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        fill
        sizes={sizes}
        quality={75}
        preload={preload}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className={contain ? "object-contain bg-white" : "object-cover"}
      />
    </div>
  );
}
