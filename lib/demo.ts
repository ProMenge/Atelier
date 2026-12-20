import "server-only";
import { cookies } from "next/headers";
import { DEMO_COOKIE } from "@/lib/demo-cookie";

export async function hasDemoCookie() {
  return (await cookies()).get(DEMO_COOKIE)?.value === "1";
}

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();

/**
 * What guests see in Messages: invented enquiries, never the real inbox
 * (contact_messages has no public read policy, and the demo never uses a session).
 */
export function sampleMessages() {
  return [
    {
      id: "demo-1",
      name: "Clara Mendes (sample)",
      email: "clara@example.com",
      type: "house",
      message:
        "We bought a plot on a south-facing slope above Colares, about 2,400 m² with old dry-stone terraces. We'd like a house for four that keeps the terraces. Could we visit the site together in spring?",
      handled: false,
      created_at: hoursAgo(5),
    },
    {
      id: "demo-2",
      name: "Hendrik Vos (sample)",
      email: "hendrik@example.org",
      type: "restoration",
      message:
        "Our family owns a granary in Minho that has been empty since the 1980s. The roof is gone but the walls are sound. We'd like to know what a careful restoration would involve before we apply for permits.",
      handled: false,
      created_at: hoursAgo(29),
    },
    {
      id: "demo-3",
      name: "Parish of Santa Luzia (sample)",
      email: "obras@example.pt",
      type: "public",
      message: "We are preparing a small competition for a reading room in the old fish market and would like to invite three studios.",
      handled: true,
      created_at: hoursAgo(120),
    },
  ];
}
