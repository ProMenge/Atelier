"use server";

import { z } from "zod";

const Enquiry = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(120),
  email: z.email("Please check the email address.").max(200),
  type: z.enum(["house", "restoration", "public", "stay"]),
  message: z.string().trim().min(20, "A couple of sentences about the site and brief, please.").max(4000),
});

export type EnquiryState = { ok: boolean; message: string; errors?: Partial<Record<keyof z.infer<typeof Enquiry>, string>> };

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const parsed = Enquiry.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: EnquiryState["errors"] = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as keyof typeof errors] ??= issue.message;
    return { ok: false, message: "Some fields need another look.", errors };
  }
  // TODO(database step): verify the Turnstile token server-side and insert into contact_messages via the secret key.
  return { ok: true, message: "Thank you. In this concept your message is checked but not stored or answered yet." };
}
