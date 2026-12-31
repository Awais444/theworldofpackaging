"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "on" | "out" | "pre";

/**
 * Changing second line of the homepage H1. The whole line ("your labels.") is swapped, so it stays centred for
 * short and long words. The box has a fixed one-line height, so nothing below it moves. The outgoing line slides
 * up and fades (0.25s), then the next slides in from below (0.3s). The first line is server-rendered. Pauses on
 * hover, on focus inside [data-hero-focus] and while the tab is hidden. Reduced motion: never starts.
 * Decorative (aria-hidden): the H1 carries an sr-only sentence.
 */
export function HeroRotator({ words, lead, interval = 2400 }: { words: string[]; lead: string; interval?: number }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("on");
  const paused = useRef(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    const focusRoot = el?.closest("[data-hero-focus]");
    const pause = () => (paused.current = true);
    const resume = () => (paused.current = false);
    el?.addEventListener("pointerenter", pause);
    el?.addEventListener("pointerleave", resume);
    focusRoot?.addEventListener("focusin", pause);
    focusRoot?.addEventListener("focusout", resume);
    const timers: number[] = [];
    const id = window.setInterval(() => {
      if (paused.current || document.visibilityState !== "visible") return;
      setPhase("out");
      timers.push(
        window.setTimeout(() => {
          setI((n) => (n + 1) % words.length);
          setPhase("pre");
          // Two frames so the "pre" position is painted before the transition to "on" starts.
          requestAnimationFrame(() => requestAnimationFrame(() => setPhase("on")));
        }, 250),
      );
    }, interval);
    return () => {
      window.clearInterval(id);
      timers.forEach(clearTimeout);
      el?.removeEventListener("pointerenter", pause);
      el?.removeEventListener("pointerleave", resume);
      focusRoot?.removeEventListener("focusin", pause);
      focusRoot?.removeEventListener("focusout", resume);
    };
  }, [words.length, interval]);

  return (
    <span ref={root} aria-hidden="true" className="block whitespace-nowrap">
      <span data-phase={phase} className="hero-word block">
        <span className="hidden sm:inline">{lead} </span>
        <span className="text-blue-600">{words[i]}</span>
      </span>
    </span>
  );
}
