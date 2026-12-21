import Image from "next/image";
import { STOCK } from "@/content/photos";

/** Inline photo for guides: <StockPhoto id="pinkCartons" caption="…" />. STOCK only, never client work. */
export function StockPhoto({ id, caption }: { id: keyof typeof STOCK; caption: string }) {
  const photo: { file: string; alt: string; position?: string } = STOCK[id];
  return (
    <figure className="my-8">
      <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-silver-100">
        <Image src={`${photo.file}-1200.webp`} alt={photo.alt} fill sizes="(min-width: 800px) 768px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
      </div>
      <figcaption className="mt-3 text-sm text-ink-500">{caption}</figcaption>
    </figure>
  );
}
