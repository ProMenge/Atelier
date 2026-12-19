"use server";

import { z } from "zod";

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
  // TODO(database step): verify the Turnstile token server-side and insert into contact_messages via the secret key.
  return { ok: true, attempt, message: "Thank you. In this concept your message is checked but not stored or answered yet." };
}
