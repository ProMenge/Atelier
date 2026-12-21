"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { saveProject, type FormState } from "../actions";
import { MediaPicker, type LibraryItem } from "../MediaPicker";
import { Field, input, primaryButton } from "../ui";

export type ProjectRow = {
  id: string;
  slug: string;
  sort: number;
  title: string;
  place: string;
  country: string;
  year: number;
  status: string;
  type: string;
  programme: string;
  area: string;
  plot: string | null;
  materials: string;
  team: string;
  lead: string;
  credits: string;
  story: { heading: string; body: string }[];
  cover_id: string | null;
  hero_id: string | null;
  plan_id: string | null;
  band_id: string | null;
  gallery: string[];
  published: boolean;
};

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function ProjectForm({ project, library: initial, storageBase }: { project?: ProjectRow; library: LibraryItem[]; storageBase: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProject, { attempt: 0 });
  const [library, setLibrary] = useState(initial);
  const [story, setStory] = useState(project?.story.length ? project.story : [{ heading: "", body: "" }]);
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const status = useRef<HTMLParagraphElement>(null);
  const f = state.fields ?? {};
  const added = (item: LibraryItem) => setLibrary((l) => [item, ...l]);
  const picker = { library, onUploaded: added, storageBase };

  useEffect(() => {
    if (state.attempt) status.current?.focus();
  }, [state]);

  return (
    <form
      // Submitting through onSubmit keeps what was typed if the server sends the form back with errors
      // (a plain form action would reset every field).
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="flex flex-col gap-12"
      noValidate
    >
      {project && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="story" value={JSON.stringify(story)} />

      <p ref={status} tabIndex={-1} role="alert" className={state.error ? "bg-stone px-4 py-3 text-ui" : "sr-only"}>
        {state.error}
      </p>

      <section className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        <h2 className="text-lead md:col-span-2">Basics</h2>
        <Field label="Title" error={f.title}>
          <input
            name="title"
            defaultValue={project?.title}
            required
            aria-invalid={!!f.title}
            className={input}
            onChange={(e) => !slugTouched && setSlug(slugify(e.currentTarget.value))}
          />
        </Field>
        <Field label="Slug (the address: /projects/slug)" error={f.slug}>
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
        <Field label="Place" error={f.place}>
          <input name="place" defaultValue={project?.place} required aria-invalid={!!f.place} className={input} />
        </Field>
        <Field label="Country" error={f.country}>
          <input name="country" defaultValue={project?.country} required aria-invalid={!!f.country} className={input} />
        </Field>
        <Field label="Year" error={f.year}>
          <input name="year" type="number" inputMode="numeric" defaultValue={project?.year ?? new Date().getFullYear()} aria-invalid={!!f.year} className={input} />
        </Field>
        <Field label="Order on the site (lower comes first)" error={f.sort}>
          <input name="sort" type="number" inputMode="numeric" defaultValue={project?.sort ?? 0} aria-invalid={!!f.sort} className={input} />
        </Field>
        <Field label="Type" error={f.type}>
          <select name="type" defaultValue={project?.type ?? "house"} className={input}>
            <option value="house">House</option>
            <option value="public">Public building</option>
            <option value="stay">Place to stay</option>
          </select>
        </Field>
        <Field label="Status" error={f.status}>
          <select name="status" defaultValue={project?.status ?? "Completed"} className={input}>
            <option>Completed</option>
            <option>On site</option>
          </select>
        </Field>
      </section>

      <section className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        <h2 className="text-lead md:col-span-2">Project sheet</h2>
        <Field label="Programme" error={f.programme}>
          <input name="programme" defaultValue={project?.programme} className={input} />
        </Field>
        <Field label="Area" hint="For example 412 m²" error={f.area}>
          <input name="area" defaultValue={project?.area} className={input} />
        </Field>
        <Field label="Plot (optional)" error={f.plot}>
          <input name="plot" defaultValue={project?.plot ?? ""} className={input} />
        </Field>
        <Field label="Materials" error={f.materials}>
          <input name="materials" defaultValue={project?.materials} className={input} />
        </Field>
        <Field label="Team" error={f.team} className="md:col-span-2">
          <input name="team" defaultValue={project?.team} className={input} />
        </Field>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-lead">Text</h2>
        <Field label="Lead (the opening paragraph, up to 600 characters)" error={f.lead}>
          <textarea name="lead" rows={3} defaultValue={project?.lead} aria-invalid={!!f.lead} className={`${input} resize-y`} />
        </Field>
        <fieldset className="flex flex-col gap-6">
          <legend className="mb-2 text-small text-mute">Story: short sections with a heading</legend>
          {story.map((s, i) => (
            <div key={i} className="flex flex-col gap-3 border-l-2 border-rule pl-4">
              <Field label={`Section ${i + 1} heading`}>
                <input
                  value={s.heading}
                  onChange={(e) => setStory(story.map((x, j) => (j === i ? { ...x, heading: e.currentTarget.value } : x)))}
                  className={input}
                />
              </Field>
              <Field label={`Section ${i + 1} text`}>
                <textarea
                  rows={4}
                  value={s.body}
                  onChange={(e) => setStory(story.map((x, j) => (j === i ? { ...x, body: e.currentTarget.value } : x)))}
                  className={`${input} resize-y`}
                />
              </Field>
              {story.length > 1 && (
                <button type="button" onClick={() => setStory(story.filter((_, j) => j !== i))} className="inline-flex min-h-11 cursor-pointer items-center self-start text-small text-mute underline underline-offset-4">
                  Remove section {i + 1}
                </button>
              )}
            </div>
          ))}
          {story.length < 8 && (
            <button type="button" onClick={() => setStory([...story, { heading: "", body: "" }])} className="inline-flex min-h-11 cursor-pointer items-center self-start text-ui underline underline-offset-4">
              Add a section
            </button>
          )}
        </fieldset>
        <Field label="Credits" error={f.credits}>
          <textarea name="credits" rows={2} defaultValue={project?.credits} className={`${input} resize-y`} />
        </Field>
      </section>

      <section className="grid gap-x-8 gap-y-10 md:grid-cols-2">
        <h2 className="text-lead md:col-span-2">Images</h2>
        <MediaPicker {...picker} name="hero_id" label="Hero (wide, top of the page)" defaultValue={project?.hero_id ? [project.hero_id] : []} error={f.hero_id} />
        <MediaPicker {...picker} name="cover_id" label="Cover (tall card in lists)" hint="Falls back to the hero." defaultValue={project?.cover_id ? [project.cover_id] : []} />
        <MediaPicker {...picker} name="gallery" label="Gallery" multiple hint="The first two sit side by side, the third runs wide." defaultValue={project?.gallery ?? []} error={f.gallery} />
        <MediaPicker {...picker} name="plan_id" label="Plan drawing (optional)" defaultValue={project?.plan_id ? [project.plan_id] : []} />
        <MediaPicker {...picker} name="band_id" label="Full-width band (optional)" defaultValue={project?.band_id ? [project.band_id] : []} />
      </section>

      <div className="-mx-page sm:sticky sm:bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-ink bg-paper px-page py-4">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-ui">
          <input type="checkbox" name="published" defaultChecked={project?.published} className="size-5 accent-ink" />
          Published on the site
        </label>
        <div className="flex items-center gap-6">
          <Link href="/admin/projects" className="inline-flex min-h-11 items-center text-ui text-mute underline underline-offset-4">
            Cancel
          </Link>
          <button type="submit" disabled={pending} className={primaryButton}>
            {pending ? "Saving…" : "Save project"}
          </button>
        </div>
      </div>
    </form>
  );
}
