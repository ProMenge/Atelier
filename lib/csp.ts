// Content-Security-Policy. Public pages are static, so they cannot carry a nonce: they allow
// inline scripts (Next's hydration data) but no other origin than Turnstile. The admin and
// sign-in pages are rendered per request and use a nonce with strict-dynamic.
const isDev = process.env.NODE_ENV === "development";
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const turnstile = "https://challenges.cloudflare.com";

function join(parts: string[]) {
  return parts.filter(Boolean).join("; ");
}

const common = [
  `default-src 'self'`,
  `style-src 'self' 'unsafe-inline'`,
  `font-src 'self'`,
  `frame-src ${turnstile}`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  isDev ? "" : "upgrade-insecure-requests",
];

export const publicCsp = join([
  `script-src 'self' 'unsafe-inline' ${turnstile}${isDev ? " 'unsafe-eval'" : ""}`,
  `img-src 'self' data: blob:`,
  `connect-src 'self' ${turnstile}`,
  ...common,
]);

export function adminCsp(nonce: string) {
  return join([
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${turnstile}${isDev ? " 'unsafe-eval'" : ""}`,
    `img-src 'self' data: blob: ${supabase}`.trim(),
    `connect-src 'self' ${supabase} ${supabase.replace(/^http/, "ws")} ${turnstile}`.replace(/\s+/g, " ").trim(),
    ...common,
  ]);
}
