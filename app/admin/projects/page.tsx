import type { Metadata } from "next";
import Link from "next/link";
import { typeLabel, type ProjectType } from "@/lib/content";
import { db } from "../data";
import { Notice, PageTitle, primaryButton } from "../ui";

export const metadata: Metadata = { title: "Projects" };

export default async function AdminProjects({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; demo?: string }> }) {
  const params = await searchParams;
  const supabase = await db();
  const { data: projects } = await supabase
    .from("projects")
    .select("id, slug, title, place, year, type, published, updated_at")
    .order("sort")
    .order("year", { ascending: false });
  return (
    <>
      <PageTitle action={<Link href="/admin/projects/new" className={primaryButton}>New project</Link>}>Projects.</PageTitle>
      {params.saved && <Notice>Project saved. The public site is updated.</Notice>}
      {params.deleted && <Notice>Project deleted.</Notice>}
      {params.demo === "saved" && <Notice>Demo mode: the form passed every check, but nothing was saved.</Notice>}
      {params.demo === "deleted" && <Notice>Demo mode: nothing was deleted.</Notice>}
      <table className="w-full border-collapse text-left text-ui">
        <caption className="sr-only">All projects, in the order they appear on the site</caption>
        <thead className="text-small text-mute">
          <tr className="border-b border-ink">
            <th scope="col" className="py-2 font-normal">Title</th>
            <th scope="col" className="hidden py-2 font-normal md:table-cell">Type</th>
            <th scope="col" className="hidden py-2 font-normal sm:table-cell">Place</th>
            <th scope="col" className="py-2 font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {(projects ?? []).map((p) => (
            <tr key={p.id} className="border-b border-rule">
              <td className="py-3 pr-4">
                <Link href={`/admin/projects/${p.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {p.title}
                </Link>
              </td>
              <td className="hidden py-3 pr-4 text-mute md:table-cell">{typeLabel[p.type as ProjectType]}</td>
              <td className="hidden py-3 pr-4 text-mute sm:table-cell">
                {p.place}, {p.year}
              </td>
              <td className="py-3">{p.published ? "Published" : <span className="bg-stone px-2 py-0.5">Draft</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {projects?.length === 0 && <p className="mt-6 text-ui text-mute">No projects yet.</p>}
    </>
  );
}
