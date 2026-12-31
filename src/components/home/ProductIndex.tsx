"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ProductRow = { href: string; name: string; text: string; image: string; alt: string; position?: string };

/** Large list of products beside one photo that changes with the row in view or under the pointer. */
export function ProductIndex({ rows }: { rows: ProductRow[] }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    // A thin band across the middle of the screen: the row crossing it is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setLoaded(true);
          setActive(items.indexOf(e.target));
        }
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ul ref={list} className="border-t border-silver-300 lg:col-span-7">
        {rows.map((r, i) => (
          <li key={r.href} className="border-b border-silver-300">
            <Link
              href={r.href}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex min-h-20 items-center gap-4 py-4 lg:min-h-24"
            >
              <span className="relative h-16 w-16 shrink-0 overflow-hidden bg-silver-100 lg:hidden">
                <Image src={r.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block font-heading text-[22px] font-semibold leading-tight tracking-[-0.02em] transition-[color,transform] duration-300 lg:text-[38px]", active === i ? "text-blue-600 lg:translate-x-4" : "text-ink-900")}>{r.name}</span>
                <span className={cn("mt-1 block text-sm text-ink-500 transition-transform duration-300 lg:text-base", active === i && "lg:translate-x-4")}>{r.text}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className={cn("h-6 w-6 shrink-0 transition-colors lg:h-8 lg:w-8", active === i ? "text-blue-600" : "text-ink-400")} />
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--header-h)+32px)] aspect-square max-h-[calc(100svh-var(--header-h)-64px)] w-full overflow-hidden bg-silver-100">
          {rows.map(
            (r, i) =>
              (loaded || i === 0) && (
                <Image key={r.href} src={r.image} alt="" fill sizes="40vw" style={{ objectPosition: r.position }} className={cn("object-cover transition-opacity duration-500", active === i ? "opacity-100" : "opacity-0")} />
              ),
          )}
        </div>
      </div>
    </div>
  );
}
