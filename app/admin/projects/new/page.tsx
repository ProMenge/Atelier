import type { Metadata } from "next";
import { getLibrary, storageBase } from "../../data";
import { PageTitle } from "../../ui";
import { ProjectForm } from "../ProjectForm";

export const metadata: Metadata = { title: "New project" };

export default async function NewProject() {
  return (
    <>
      <PageTitle>New project.</PageTitle>
      <ProjectForm library={await getLibrary()} storageBase={storageBase()} />
    </>
  );
}
