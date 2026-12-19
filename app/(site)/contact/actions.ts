"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { hasSupabase } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";

const Enquiry = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(120),
  email: z.email("Please check the email address.").max(200),
  type: z.enum(["house", "restoration", "public", "stay"]),
  message: z.string().trim().min(20, "A couple of sentences about the site and brief, please.").max(4000),
});

type Field = keyof z.infer<typeof Enquiry>;
export type EnquiryState = {
  ok: boolean;
  message: string;
  /** Increments on every submit so the form can move focus once per result. */
  attempt: number;
  errors?: Partial<Record<Field, string>>;
  /** What the visitor typed, returned on error so nothing is lost. */
  values?: Partial<Record<Field, string>>;
};

export async function sendEnquiry(prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const attempt = prev.attempt + 1;
  const values = Object.fromEntries(
    (["name", "email", "type", "message"] as const).map((k) => [k, String(form.get(k) ?? "")]),
  ) as Record<Field, string>;
  const parsed = Enquiry.safeParse(values);
  if (!parsed.success) {
    const errors: EnquiryState["errors"] = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as keyof typeof errors] ??= issue.message;
    return { ok: false, message: "Some fields need another look.", attempt, errors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(String(form.get("cf-turnstile-response") ?? ""), ip))) {
    return { ok: false, attempt, values, message: "We couldn't confirm you're not a bot. Please try again." };
  }

  if (!hasSupabase()) {
    return { ok: true, attempt, message: "Thank you. The database isn't connected in this copy, so the message was checked but not stored." };
  }
  // Secret key: there is no public insert policy on contact_messages, only this server path after Turnstile.
  const { error } = await createAdminClient().from("contact_messages").insert(parsed.data);
  if (error) {
    console.error("contact_messages insert failed", error.code);
    return { ok: false, attempt, values, message: "Something went wrong on our side. Please try again in a minute." };
  }
  return { ok: true, attempt, message: "Thank you. Your message reached the studio's (demo) inbox." };
}
