import type { Metadata } from "next";
import { getLibrary, storageBase } from "../../data";
import { PageTitle } from "../../ui";
import { EntryForm } from "../EntryForm";

export const metadata: Metadata = { title: "New entry" };

export default async function NewEntry() {
  return (
    <>
      <PageTitle>New journal entry.</PageTitle>
      <EntryForm library={await getLibrary()} storageBase={storageBase()} />
    </>
  );
}
