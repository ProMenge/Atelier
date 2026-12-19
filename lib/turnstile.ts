import "server-only";
import { serverEnv } from "@/lib/env";

/**
 * Server-side check of a Cloudflare Turnstile token. Without a secret key the check
 * only passes in development, so a misconfigured production site never accepts bots.
 */
export async function verifyTurnstile(token: string, ip?: string | null): Promise<boolean> {
  const secret = serverEnv.turnstileSecret();
  if (!secret) return process.env.NODE_ENV === "development";
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
