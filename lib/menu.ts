import "server-only";
import { onSite } from "@/lib/content";
import { getJournal, getProjects } from "@/lib/data";
import { img } from "@/lib/images";
import type { MenuProps } from "@/components/SiteHeader";

/** What the header's menu shows: counts, the five preview photos and the buildings on site. */
export async function getMenuProps(): Promise<MenuProps> {
  const [projects, journal] = await Promise.all([getProjects(), getJournal()]);
  return {
    counts: { projects: projects.length, journal: journal.length },
    previews: {
      projects: img("talude-card"),
      studio: img("studio-interior"),
      approach: img("journal-model"),
      journal: img("journal-lime"),
      contact: img("saltmarsh"),
    },
    onSite: onSite.map((p) => p.title).join(" · "),
  };
}
