"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sideways row that moves with the page scroll on desktop (it sets the row's own scroll position, so
 * keyboard focus and the trackpad still work) and is a normal swipe row on touch or with reduced motion.
 */
export function ScrollRail({ children, reverse = false, label }: { children: ReactNode; reverse?: boolean; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)").matches) return;
    let frame = 0;
    let near = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
      el.scrollLeft = (reverse ? 1 - p : p) * (el.scrollWidth - el.clientWidth);
    };
    const request = () => {
      if (near && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      near = Boolean(e?.isIntersecting);
      request();
    });
    io.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", request);
    };
  }, [reverse]);
  return (
    <ul ref={ref} aria-label={label} className="rail flex gap-3 overflow-x-auto px-[var(--gutter)] lg:gap-4">
      {children}
    </ul>
  );
}
