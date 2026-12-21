import { getEntry, getJournal } from "@/lib/data";
import { ogContentType, ogImage, ogSize, titleLines } from "@/lib/og";

export const alt = "A journal entry from Corbel & Ash, a fictional architecture studio (concept project)";
export const size = ogSize;
export const contentType = ogContentType;
export const generateStaticParams = async () => (await getJournal()).map((e) => ({ slug: e.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const entry = await getEntry((await params).slug);
  if (!entry) return ogImage({ lines: ["Journal."], meta: "Corbel & Ash" });
  const date = new Date(entry.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return ogImage({ lines: titleLines(entry.title, 18), meta: `Journal · ${date}`, image: entry.image.src });
}
