import type { ElementType } from "react";

// DESIGN §2 + MOTION #1 (Corbel Rise): each line rises out of a mask and slides out to its step.
// Used only for the home statement and the home ink band.
type Props = { lines: string[]; as?: ElementType; className?: string; step?: string; animate?: boolean };

export function CorbelHeading({ lines, as: Tag = "h1", className = "", step = "8vw", animate = true }: Props) {
  return (
    <Tag className={`flex flex-col ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.22em] -mb-[0.14em]" style={{ paddingLeft: `calc(${step} * ${i})` }}>
          <span
            className={`block ${animate ? "animate-corbel" : ""}`}
            style={{ ["--step" as string]: `calc(${step} * ${i})`, animationDelay: `calc(var(--pre-delay, 0ms) + ${i * 90}ms)` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
