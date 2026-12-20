import { Photo } from "@/components/Photo";
import type { Img } from "@/lib/images";

// MOTION Extras #21 Horizontal gallery. On wide screens a band of photographs travels sideways while the
// page scrolls down at its normal speed: the section is exactly as tall as the sideways travel, so
// nothing is hijacked. CSS scroll timeline, no script. On phones, with reduced motion, or where scroll
// timelines are unsupported it is a plain row you can swipe or scroll.
const H = 72; // photo height on wide screens, in vh

export function HorizontalGallery({ images, label }: { images: Img[]; label: string }) {
  if (images.length < 2) return null;
  const sum = images.reduce((s, im) => s + im.width / im.height, 0);
  return (
    <section aria-label={label} className="hgallery" style={{ ["--sum" as string]: sum.toFixed(3), ["--count" as string]: images.length }}>
      <div className="hgallery-sticky">
        <div className="hgallery-track">
          {images.map((im) => (
            <Photo
              key={im.src}
              image={im}
              ratio={`${im.width} / ${im.height}`}
              sizes={`(min-width: 1024px) ${Math.round((H * im.width) / im.height)}vh, 85vw`}
              className="hgallery-item"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
