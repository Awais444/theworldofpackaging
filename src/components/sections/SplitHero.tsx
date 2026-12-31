import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { cn } from "@/lib/utils";

/**
 * First screen of inner pages: text on the left, one photo that runs to the right edge and the fold.
 * `media` is a photo with `fill` (or `framed` for a visual that keeps its own shape on a pale panel).
 * Without media the title takes the full width in larger type.
 */
export function SplitHero({ crumbs, title, children, media, framed = false }: { crumbs: Crumb[]; title: ReactNode; children?: ReactNode; media?: ReactNode; framed?: boolean }) {
  if (!media) {
    return (
      <section className="hero-in bg-white pb-14 pt-6 lg:pb-20">
        <div className="container-x">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 lg:mt-14">
            <h1 data-hero-line className="page-title page-title-wide">{title}</h1>
            {children && <div data-hero-line className="mt-6 max-w-2xl lg:mt-8">{children}</div>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="hero-in split-hero bg-white">
      <div className="split-hero-text">
        <Breadcrumbs items={crumbs} />
        <div className="my-auto py-10">
          <h1 data-hero-line className="page-title">{title}</h1>
          {children && <div data-hero-line className="mt-5 max-w-xl lg:mt-7">{children}</div>}
        </div>
      </div>
      <div className={cn("split-hero-media", framed && "grid place-items-center bg-blue-50 p-6 lg:p-12")}>{media}</div>
    </section>
  );
}
