"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** What animates in each section: list and grid items one by one, everything else as a block. */
function revealTargets(main: HTMLElement): Array<{ el: HTMLElement; delay: number }> {
  const out: Array<{ el: HTMLElement; delay: number }> = [];
  for (const block of main.querySelectorAll<HTMLElement>(".section-y > .container-x > *")) {
    // Blocks that already animate (FadeIn) are left alone.
    if (block.matches("[data-fade]") || block.querySelector("[data-fade]")) continue;
    const items = [...block.children] as HTMLElement[];
    const isGroup = block.matches("ul, ol, .grid") && items.length > 1;
    (isGroup ? items : [block]).forEach((el, i) => out.push({ el, delay: isGroup ? (i % 4) * 80 : 0 }));
  }
  return out;
}

/**
 * Page change: the new page fades and rises in (not on the first load, so LCP is unaffected).
 * Scrolling: content still below the fold fades and slides up once as it enters the screen.
 * Everything is visible without JS and with reduced motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [first] = useState(pathname);
  const [moved, setMoved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  if (!moved && pathname !== first) setMoved(true);

  useEffect(() => {
    if (!root.current || reducedMotion()) return;
    const targets = revealTargets(root.current).filter(({ el }) => el.getBoundingClientRect().top > window.innerHeight);
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          observer.unobserve(el);
          el.dataset.reveal = "in";
          // Clean up afterwards so hover transitions and sticky children behave normally.
          timers.push(window.setTimeout(() => clear(el), 1100));
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const clear = (el: HTMLElement) => {
      delete el.dataset.reveal;
      el.style.removeProperty("--reveal-delay");
    };
    for (const { el, delay } of targets) {
      el.dataset.reveal = "out";
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      targets.forEach(({ el }) => clear(el));
    };
  }, [pathname]);

  return (
    <div
      key={pathname}
      ref={root}
      className={moved ? "page-in" : undefined}
      // Scroll-driven sections (collapsible page) measure positions: refresh them once the page has settled.
      onAnimationEnd={(e) => e.target === e.currentTarget && window.dispatchEvent(new Event("resize"))}
    >
      {children}
    </div>
  );
}
