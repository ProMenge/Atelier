"use client";

import { useActionState, useEffect, useRef } from "react";
import { Turnstile } from "@/components/Turnstile";
import { sendEnquiry, type EnquiryState } from "./actions";

const options = [
  { value: "house", label: "A new house" },
  { value: "restoration", label: "Restoring a building" },
  { value: "public", label: "A public building" },
  { value: "stay", label: "A place to stay" },
];

const field =
  "min-h-13 border-0 border-b-2 border-ink bg-transparent py-2 text-[clamp(1.5rem,2.2vw,2rem)] tracking-[-0.02em] text-ink focus-visible:outline-offset-2";

export function EnquiryForm({ siteKey }: { siteKey: string }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { ok: false, message: "", attempt: 0 });
  const err = state.errors ?? {};
  const v = state.values ?? {};
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  // After each result: focus the first invalid field, or announce success and clear the form.
  useEffect(() => {
    if (state.attempt === 0) return;
    if (state.ok) {
      formRef.current?.reset();
      statusRef.current?.focus();
    } else {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  return (
    <form ref={formRef} key={state.attempt} action={action} noValidate className="col-span-12 flex flex-col gap-10 md:col-span-7 md:col-start-6">
      <div className="flex flex-wrap gap-x-8 gap-y-10">
        <label className="flex flex-[1_1_240px] flex-col gap-1.5 text-small text-mute">
          Your name
          <input name="name" type="text" defaultValue={v.name} autoComplete="name" required aria-invalid={!!err.name} aria-describedby={err.name ? "e-name" : undefined} className={field} />
          {err.name && <span id="e-name" className="text-ink">{err.name}</span>}
        </label>
        <label className="flex flex-[1_1_240px] flex-col gap-1.5 text-small text-mute">
          Email
          <input name="email" type="email" defaultValue={v.email} autoComplete="email" required aria-invalid={!!err.email} aria-describedby={err.email ? "e-email" : undefined} className={field} />
          {err.email && <span id="e-email" className="text-ink">{err.email}</span>}
        </label>
      </div>
      <fieldset>
        <legend className="mb-2 text-small text-mute">What are you planning?</legend>
        <div className="flex flex-wrap gap-x-8">
          {options.map((o, i) => (
            <label key={o.value} className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-xl tracking-[-0.01em]">
              <input type="radio" name="type" value={o.value} defaultChecked={v.type ? v.type === o.value : i === 0} className="size-5 accent-ink" />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex flex-col gap-1.5 text-small text-mute">
        About the site and the brief
        <textarea name="message" rows={4} defaultValue={v.message} required aria-invalid={!!err.message} aria-describedby={err.message ? "e-message" : undefined} className="resize-y border-0 border-b-2 border-ink bg-transparent py-2 text-xl leading-normal text-ink focus-visible:outline-offset-2" />
        {err.message && <span id="e-message" className="text-ink">{err.message}</span>}
      </label>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <div className="flex max-w-[320px] flex-col gap-2">
          <Turnstile siteKey={siteKey} resetKey={state.attempt} />
          <p className="text-small text-mute">Protected by Cloudflare Turnstile. We only use your details to reply.</p>
        </div>
        <button type="submit" disabled={pending} className="inline-flex min-h-14 cursor-pointer items-center bg-ink px-9 text-lg text-paper disabled:opacity-60">
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className={state.message ? "text-lg" : "sr-only"}>
        {state.message}
      </p>
      <p className="text-small text-mute">This is a portfolio concept: messages are stored for the demo admin but never answered.</p>
    </form>
  );
}
