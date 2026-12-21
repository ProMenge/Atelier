import { getProjects } from "@/lib/data";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Corbel & Ash, a fictional architecture studio in Lisbon (concept project)";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const [first] = await getProjects();
  return ogImage({
    lines: ["We build on", "what the ground", "already holds."],
    stepped: true,
    meta: "Architects, Lisbon",
    image: first?.hero.src,
  });
}
