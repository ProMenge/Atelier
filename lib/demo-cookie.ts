// Guest mode for the admin ("demo"). The cookie grants nothing: a guest has no Supabase session,
// reads only what is already public, and every write stops after validation. It is readable by
// scripts on purpose, so the upload helper can keep demo images in the browser.
export const DEMO_COOKIE = "ca_demo";
export const DEMO_MAX_AGE = 60 * 60 * 2;
