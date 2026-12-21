"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { MediaRow } from "./actions";
import { uploadImage } from "./upload";

export type LibraryItem = MediaRow & { url: string };

type Props = {
  name: string;
  label: string;
  library: LibraryItem[];
  onUploaded: (item: LibraryItem) => void;
  /** Bucket public URL prefix for new uploads. */
  storageBase: string;
  defaultValue?: string[];
  multiple?: boolean;
  hint?: string;
  error?: string;
};

function Thumb({ item }: { item: LibraryItem }) {
  return (
    <span className="relative block aspect-[4/3] w-full overflow-hidden bg-rule">
      <Image src={item.url} alt="" fill sizes="160px" quality={75} unoptimized={item.url.startsWith("blob:")} className="object-cover" />
    </span>
  );
}

/** Choose one image (or an ordered set) from the media library, or upload a new one. */
export function MediaPicker({ name, label, library, onUploaded, storageBase, defaultValue = [], multiple, hint, error }: Props) {
  const [value, setValue] = useState<string[]>(defaultValue);
  const [upload, setUpload] = useState<{ pending: boolean; error?: string }>({ pending: false });
  const dialog = useRef<HTMLDialogElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const alt = useRef<HTMLInputElement>(null);
  const id = useId();
  const chosen = value.map((v) => library.find((m) => m.id === v)).filter((m): m is LibraryItem => Boolean(m));

  const toggle = (mid: string) =>
    setValue((cur) => (multiple ? (cur.includes(mid) ? cur.filter((x) => x !== mid) : [...cur, mid]) : cur[0] === mid ? [] : [mid]));

  async function doUpload() {
    const f = file.current?.files?.[0];
    const text = alt.current?.value.trim() ?? "";
    if (!f) return setUpload({ pending: false, error: "Choose a file first." });
    if (!text) return setUpload({ pending: false, error: "Describe the image first (alt text)." });
    setUpload({ pending: true });
    const res = await uploadImage(f, text);
    if (!res.row) return setUpload({ pending: false, error: res.error });
    onUploaded({ ...res.row, url: res.url ?? `${storageBase}/${res.row.src}` });
    setValue((cur) => (multiple ? [...cur, res.row!.id] : [res.row!.id]));
    if (file.current) file.current.value = "";
    if (alt.current) alt.current.value = "";
    setUpload({ pending: false });
  }

  return (
    <div className="flex flex-col gap-2" role="group" aria-labelledby={`${id}-label`} aria-describedby={error ? `${id}-error` : undefined}>
      <input type="hidden" name={name} value={value.join(",")} />
      <span id={`${id}-label`} className="text-small text-mute">
        {label}
      </span>
      {chosen.length > 0 ? (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {chosen.map((m, i) => (
            <li key={m.id} className="flex flex-col gap-1">
              <Thumb item={m} />
              <span className="line-clamp-2 text-micro text-mute">
                {multiple && `${i + 1}. `}
                {m.alt}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ui">No image chosen.</p>
      )}
      {hint && <p className="text-small text-mute">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-small">
          {error}
        </p>
      )}
      <div className="flex gap-4">
        <button type="button" onClick={() => dialog.current?.showModal()} className="inline-flex min-h-11 cursor-pointer items-center text-ui underline underline-offset-4">
          {chosen.length ? "Change" : "Choose"} {multiple ? "images" : "image"}
        </button>
        {!multiple && chosen.length > 0 && (
          <button type="button" onClick={() => setValue([])} className="inline-flex min-h-11 cursor-pointer items-center text-ui text-mute underline underline-offset-4">
            Remove
          </button>
        )}
      </div>

      <dialog ref={dialog} aria-labelledby={`${id}-dialog`} className="m-auto max-h-[90dvh] w-[min(960px,calc(100vw-32px))] bg-paper p-0 text-ink backdrop:bg-ink/50">
        <div className="flex flex-col gap-6 p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id={`${id}-dialog`} className="text-lead">
              {label}
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} className="inline-flex min-h-11 cursor-pointer items-center bg-ink px-6 text-ui text-paper">
              Done
            </button>
          </div>
          <p className="text-small text-mute">
            {multiple ? "Select images in the order they should appear. Select again to remove." : "Select one image. Select it again to clear."}
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {library.map((m) => {
              const pos = value.indexOf(m.id);
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-pressed={pos >= 0}
                    onClick={() => toggle(m.id)}
                    className={`relative flex w-full cursor-pointer flex-col gap-1 p-1 text-left ${pos >= 0 ? "outline-2 outline-ink" : ""}`}
                  >
                    <Thumb item={m} />
                    <span className="line-clamp-2 text-micro text-mute">{m.alt || "No description"}</span>
                    {pos >= 0 && (
                      <span className="absolute top-2 left-2 inline-flex min-w-6 items-center justify-center bg-ink px-1.5 text-micro text-paper">
                        {multiple ? pos + 1 : "✓"}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <fieldset className="flex flex-col gap-4 border-t border-ink pt-5">
            <legend className="sr-only">Upload a new image</legend>
            <p className="text-ui">Upload a new image</p>
            <p className="text-small text-mute">Resized to 2400 px and saved as WebP before it leaves your computer.</p>
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col gap-1.5 text-small text-mute">
                File
                <input ref={file} type="file" accept="image/*" className="min-h-11 text-ui text-ink" />
              </label>
              <label className="flex min-w-[240px] flex-1 flex-col gap-1.5 text-small text-mute">
                Description (alt text)
                <input ref={alt} type="text" maxLength={300} className="min-h-11 border-0 border-b-2 border-ink bg-transparent text-ui text-ink" />
              </label>
              <button type="button" onClick={doUpload} disabled={upload.pending} className="inline-flex min-h-11 cursor-pointer items-center bg-ink px-6 text-ui text-paper disabled:opacity-60">
                {upload.pending ? "Uploading…" : "Upload"}
              </button>
            </div>
            <p role="status" className={upload.error ? "text-small" : "sr-only"}>
              {upload.error}
            </p>
          </fieldset>
        </div>
      </dialog>
    </div>
  );
}
