import { getCity } from "@/content/cities";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export { generateStaticParams } from "./page";

export const alt = "City page preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string; city: string }> }) {
  const { slug, city } = await params;
  const c = getCity(slug, city);
  return renderOg({ eyebrow: "Packaging design", title: `Packaging design & custom boxes in ${c?.name ?? "your city"}` });
}
