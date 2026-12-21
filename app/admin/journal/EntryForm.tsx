"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { saveEntry, type FormState } from "../actions";
import { MediaPicker, type LibraryItem } from "../MediaPicker";
import { Field, input, primaryButton } from "../ui";

export type EntryRow = {
  id: string;
  slug: string;
  kind: string;
  title: string;
  summary: string;
  body: string;
  minutes: number;
  image_id: string | null;
  published: boolean;
};

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function EntryForm({ entry, library: initial, storageBase }: { entry?: EntryRow; library: LibraryItem[]; storageBase: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveEntry, { attempt: 0 });
  const [library, setLibrary] = useState(initial);
  const [slug, setSlug] = useState(entry?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(entry));
  const status = useRef<HTMLParagraphElement>(null);
  const f = state.fields ?? {};

  useEffect(() => {
    if (state.attempt) status.current?.focus();
  }, [state]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="flex flex-col gap-10"
      noValidate
    >
      {entry && <input type="hidden" name="id" value={entry.id} />}
      <p ref={status} tabIndex={-1} role="alert" className={state.error ? "bg-stone px-4 py-3 text-ui" : "sr-only"}>
        {state.error}
      </p>
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        <Field label="Title" error={f.title} className="md:col-span-2">
          <input
            name="title"
            defaultValue={entry?.title}
            required
            aria-invalid={!!f.title}
            className={input}
            onChange={(e) => !slugTouched && setSlug(slugify(e.currentTarget.value))}
          />
        </Field>
        <Field label="Slug (the address: /journal/slug)" error={f.slug}>
          <input
            name="slug"
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.currentTarget.value);
            }}
            required
            aria-invalid={!!f.slug}
            className={input}
          />
        </Field>
        <div className="grid grid-cols-2 gap-x-8">
          <Field label="Kind" error={f.kind}>
            <select name="kind" defaultValue={entry?.kind ?? "Essay"} className={input}>
              <option>Essay</option>
              <option>Process</option>
              <option>Site notes</option>
            </select>
          </Field>
          <Field label="Minutes to read" error={f.minutes}>
            <input name="minutes" type="number" inputMode="numeric" defaultValue={entry?.minutes ?? 4} aria-invalid={!!f.minutes} className={input} />
          </Field>
        </div>
        <Field label="Summary (shown in lists, up to 400 characters)" error={f.summary} className="md:col-span-2">
          <textarea name="summary" rows={2} defaultValue={entry?.summary} aria-invalid={!!f.summary} className={`${input} resize-y`} />
        </Field>
        <Field label="Text" hint="Leave a blank line between paragraphs." error={f.body} className="md:col-span-2">
          <textarea name="body" rows={14} defaultValue={entry?.body} aria-invalid={!!f.body} className={`${input} resize-y leading-relaxed`} />
        </Field>
      </div>
      <MediaPicker
        name="image_id"
        label="Image"
        library={library}
        onUploaded={(item) => setLibrary((l) => [item, ...l])}
        storageBase={storageBase}
        defaultValue={entry?.image_id ? [entry.image_id] : []}
        error={f.image_id}
      />
      <div className="-mx-page sm:sticky sm:bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-ink bg-paper px-page py-4">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-ui">
          <input type="checkbox" name="published" defaultChecked={entry?.published} className="size-5 accent-ink" />
          Published on the site
        </label>
        <div className="flex items-center gap-6">
          <Link href="/admin/journal" className="inline-flex min-h-11 items-center text-ui text-mute underline underline-offset-4">
            Cancel
          </Link>
          <button type="submit" disabled={pending} className={primaryButton}>
            {pending ? "Saving…" : "Save entry"}
          </button>
        </div>
      </div>
    </form>
  );
}
