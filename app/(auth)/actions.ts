"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { DEMO_COOKIE } from "@/lib/demo-cookie";
import { safeNext } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";

export type SignInState = { error?: string; email?: string; attempt: number };

const Credentials = z.object({
  email: z.email("Enter your email address."),
  password: z.string().min(1, "Enter your password."),
});

export async function signIn(prev: SignInState, form: FormData): Promise<SignInState> {
  const attempt = prev.attempt + 1;
  const email = String(form.get("email") ?? "");
  const parsed = Credentials.safeParse({ email, password: form.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message, email, attempt };

  const supabase = await createClient();
  // The Turnstile token is checked by Supabase Auth when CAPTCHA protection is on (docs/SETUP.md).
  const captchaToken = String(form.get("cf-turnstile-response") ?? "") || undefined;
  const { error } = await supabase.auth.signInWithPassword({ ...parsed.data, options: { captchaToken } });
  if (error) {
    const message = error.code?.startsWith("captcha")
      ? "We couldn't confirm you're not a bot. Please try again."
      : error.status === 429
        ? "Too many attempts. Wait a minute and try again."
        : "That email and password don't match.";
    return { error: message, email, attempt };
  }
  (await cookies()).delete(DEMO_COOKIE);
  // Every admin passes the authenticator step; /mfa enrols those who haven't set it up yet.
  redirect(`/mfa?next=${encodeURIComponent(safeNext(form.get("next")))}`);
}

/** Leaves guest mode. */
export async function exitDemo() {
  (await cookies()).delete(DEMO_COOKIE);
  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
