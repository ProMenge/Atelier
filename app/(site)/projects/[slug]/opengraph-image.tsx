import { getProject, getProjects } from "@/lib/data";
import { ogContentType, ogImage, ogSize, titleLines } from "@/lib/og";

export const alt = "A project by Corbel & Ash, a fictional architecture studio (concept project)";
export const size = ogSize;
export const contentType = ogContentType;
export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug);
  if (!project) return ogImage({ lines: ["Corbel & Ash."], meta: "Projects" });
  return ogImage({
    lines: titleLines(`${project.title}.`),
    meta: `${project.place}, ${project.country} · ${project.status}, ${project.year}`,
    image: project.hero.src,
  });
}
