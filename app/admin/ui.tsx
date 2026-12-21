// Small shared pieces for admin pages.
import { cloneElement, isValidElement, useId } from "react";

export const input =
  "min-h-11 w-full border-0 border-b-2 border-ink bg-transparent py-1.5 text-ui text-ink focus-visible:outline-offset-2 aria-invalid:border-b-[3px]";

export function Field({
  label,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  // Tie the hint or error to the control so screen readers read it with the field.
  const id = useId();
  const note = error ?? hint;
  const control =
    note && isValidElement<{ "aria-describedby"?: string }>(children)
      ? cloneElement(children, { "aria-describedby": id })
      : children;
  return (
    <label className={`flex flex-col gap-1.5 text-small text-mute ${className}`}>
      {label}
      {control}
      {hint && !error && <span id={id}>{hint}</span>}
      {error && (
        <span id={id} className="text-ink">
          {error}
        </span>
      )}
    </label>
  );
}

export function PageTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
      <h1 className="text-title">{children}</h1>
      {action}
    </div>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="mb-6 bg-stone px-4 py-3 text-ui">
      {children}
    </p>
  );
}

export const primaryButton = "inline-flex min-h-11 cursor-pointer items-center bg-ink px-6 text-ui text-paper no-underline hover:text-paper disabled:opacity-60";
