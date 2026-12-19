"use client";

import { useRef } from "react";

/** Six single-digit boxes. Pasting a full code into any box fills them all. */
export function OtpInput({
  value,
  onChange,
  onComplete,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  onComplete?: (v: string) => void;
  disabled?: boolean;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? "");

  const set = (next: string, focus?: number) => {
    const clean = next.replace(/\D/g, "").slice(0, 6);
    onChange(clean);
    if (focus !== undefined) refs.current[Math.min(focus, 5)]?.focus();
    if (clean.length === 6) onComplete?.(clean);
  };

  return (
    <div role="group" aria-label="6-digit code" className="flex items-center gap-2">
      {digits.map((d, i) => (
        <span key={i} className="contents">
          {i === 3 && <span aria-hidden="true" className="w-2" />}
          <input
            ref={(el) => {
              refs.current[i] = el;
            }}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            pattern="[0-9]*"
            maxLength={6}
            aria-label={`Digit ${i + 1}`}
            value={d}
            disabled={disabled}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              const typed = e.currentTarget.value.replace(/\D/g, "");
              if (!typed) return set(value.slice(0, i) + value.slice(i + 1));
              if (typed.length > 1) return set(value.slice(0, i) + typed, i + typed.length);
              const arr = digits.slice();
              arr[i] = typed;
              set(arr.join(""), i + 1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) {
                e.preventDefault();
                set(value.slice(0, i - 1) + value.slice(i), i - 1);
              }
              if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < 5) refs.current[i + 1]?.focus();
            }}
            onPaste={(e) => {
              e.preventDefault();
              set(e.clipboardData.getData("text"), 5);
            }}
            className="h-14 w-11 border-0 border-b-2 border-ink bg-transparent text-center text-title text-ink focus-visible:outline-offset-2 disabled:opacity-60"
          />
        </span>
      ))}
    </div>
  );
}
