"use client";

/** A delete form that asks for confirmation first. */
export function DeleteButton({ action, id, label }: { action: (form: FormData) => Promise<void>; id: string; label: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`${label}? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="inline-flex min-h-11 cursor-pointer items-center border-2 border-ink px-6 text-ui">{label}</button>
    </form>
  );
}
