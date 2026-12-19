import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { deleteProject } from "../../actions";
import { DeleteButton } from "../../DeleteButton";
import { db, getLibrary, storageBase } from "../../data";
import { PageTitle } from "../../ui";
import { ProjectForm, type ProjectRow } from "../ProjectForm";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const supabase = await db();
  const [{ data: project }, library] = await Promise.all([
    supabase.from("projects").select("*").eq("id", id.data).maybeSingle<ProjectRow>(),
    getLibrary(),
  ]);
  if (!project) notFound();
  return (
    <>
      <PageTitle
        action={
          project.published ? (
            <Link href={`/projects/${project.slug}`} className="inline-flex min-h-11 items-center text-ui underline underline-offset-4">
              View on the site
            </Link>
          ) : undefined
        }
      >
        {project.title}
      </PageTitle>
      <ProjectForm project={project} library={library} storageBase={storageBase()} />
      <section className="mt-16 border-t border-rule pt-6">
        <h2 className="mb-2 text-ui">Delete this project</h2>
        <p className="mb-4 text-small text-mute">It disappears from the site straight away. Its images stay in the library.</p>
        <DeleteButton action={deleteProject} id={project.id} label={`Delete ${project.title}`} />
      </section>
    </>
  );
}
