import { timingSafeEqual } from "node:crypto";
import { serverEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Daily ping so the Supabase Free project never counts as inactive (it pauses after a
 * week without activity). Called by Vercel Cron (vercel.json) with CRON_SECRET.
 */
export async function GET(request: Request) {
  const expected = `Bearer ${serverEnv.cronSecret()}`;
  const got = request.headers.get("authorization") ?? "";
  if (got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected))) {
    return new Response("unauthorized", { status: 401 });
  }
  const { count, error } = await createAdminClient().from("projects").select("id", { count: "exact", head: true });
  if (error) return Response.json({ ok: false }, { status: 500 });
  return Response.json({ ok: true, projects: count });
}
