import type { ElementType, ReactNode } from "react";

// MOTION #17 (Extras): page titles rise one letter at a time out of their mask.
// 24 ms between letters, capped so the whole title lands in under 700 ms.
// Screen readers get the plain title once; the letters are hidden from them.
type Props = { text: string; as?: ElementType; className?: string; id?: string; children?: ReactNode };

export function TitleRise({ text, as: Tag = "h1", className = "", id, children }: Props) {
  const words = text.split(" ");
  const step = Math.min(24, 480 / Math.max(1, text.length));
  let n = 0;
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w} className="inline-block overflow-hidden pb-[0.22em] -mb-[0.14em] align-top whitespace-nowrap">
            {Array.from(word).map((ch, i) => (
              <span key={i} className="title-letter inline-block" style={{ animationDelay: `calc(var(--pre-delay, 0ms) + ${Math.round(n++ * step)}ms)` }}>
                {ch}
              </span>
            ))}
            {w < words.length - 1 ? (n++, "\u00a0") : null}
          </span>
        ))}
      </span>
      {children}
    </Tag>
  );
}
