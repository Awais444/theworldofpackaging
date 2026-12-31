"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** pin: progress while a tall section scrolls past its sticky child. enter: from the bottom of the screen to the top. pass: until it has left. */
type Mode = "pin" | "enter" | "pass";

const HEADER = 76;

function progress(el: HTMLElement, mode: Mode) {
  const { top, height } = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = mode === "pin" ? (HEADER - top) / (height - (vh - HEADER)) : mode === "enter" ? (vh - top) / (vh - HEADER) : (vh - top) / (vh + height);
  return Math.min(1, Math.max(0, p));
}

/**
 * Scroll-linked section: writes progress (0–1) to the CSS variable --p and the current step to data-step;
 * near the screen. Without JS, with reduced motion, or below 1024px when `desktopOnly`, --p stays at its
 * CSS default of 1: the finished state.
 */
export function ScrollStage({ children, className, mode = "pin", steps, desktopOnly = false }: { children: ReactNode; className?: string; mode?: Mode; steps?: number; desktopOnly?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia(`(prefers-reduced-motion: no-preference)${desktopOnly ? " and (min-width: 1024px)" : ""}`);
    let frame = 0;
    let near = false;
    const update = () => {
      frame = 0;
      const p = progress(el, mode);
      el.style.setProperty("--p", p.toFixed(4));
      if (steps) el.dataset.step = String(Math.min(steps - 1, Math.floor(p * steps)));
    };
    const request = () => {
      if (near && mq.matches && !frame) frame = requestAnimationFrame(update);
    };
    const reset = () => {
      if (mq.matches) return update();
      el.style.removeProperty("--p");
      delete el.dataset.step;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = Boolean(e?.isIntersecting);
        request();
      },
      { rootMargin: "20% 0px" },
    );
    reset();
    io.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    mq.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      mq.removeEventListener("change", reset);
    };
  }, [mode, steps, desktopOnly]);

  return (
    <div ref={ref} className={`stage ${className ?? ""}`}>
      {children}
    </div>
  );
}
