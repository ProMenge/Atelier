"use client";

import { useActionState } from "react";
import { Turnstile } from "@/components/Turnstile";
import { signIn, type SignInState } from "../actions";

const field =
  "min-h-12 border-0 border-b-2 border-ink bg-transparent py-2 text-xl text-ink focus-visible:outline-offset-2";

export function SignInForm({ next, siteKey, nonce, notice }: { next: string; siteKey: string; nonce?: string; notice?: string }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, { attempt: 0 });
  const error = state.error ?? (state.attempt === 0 ? notice : undefined);
  return (
    <form action={action} className="flex flex-col gap-8" noValidate>
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-1.5 text-small text-mute">
        Email
        <input name="email" type="email" autoComplete="username" required defaultValue={state.email} className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-small text-mute">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      <Turnstile siteKey={siteKey} nonce={nonce} resetKey={state.attempt} />
      <p role="alert" className={error ? "text-ui" : "sr-only"}>
        {error}
      </p>
      <button type="submit" disabled={pending} className="inline-flex min-h-14 cursor-pointer items-center justify-center bg-ink px-9 text-lg text-paper disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
