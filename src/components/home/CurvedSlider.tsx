"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "@/lib/homeWork";

const SLOTS = 24;
const STEP = 360 / SLOTS;
/** Panels further round than this are outside the screen (or behind the viewer) and are not painted. */
const LIMIT = 62;
const SPEED = 2.2; // degrees per second

/** Signed angle of slot i on screen, -180 to 180. */
const angleOf = (i: number, turn: number) => ((((i * STEP - turn) % 360) + 540) % 360) - 180;

/**
 * Curved photo strip seen from the inside of a cylinder. The ring turns slowly by itself, moves with the
 * page scroll and can be dragged; it stops on hover, focus and with the pause button. Reduced motion: it
 * only moves by drag or with the arrows. The server renders the first position, so it shows without JS.
 */
export function CurvedSlider({ items }: { items: WorkItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const turn = useRef(0);
  const nudge = useRef(0);
  const paused = useRef(false);
  const dragged = useRef(false);
  const [stopped, setStopped] = useState(false);
  const slots = Array.from({ length: SLOTS }, (_, i) => items[i % items.length]!);

  useEffect(() => {
    paused.current = stopped;
  }, [stopped]);

  useEffect(() => {
    const el = root.current;
    const list = ring.current;
    if (!el || !list) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells = [...list.children] as HTMLElement[];
    let hold = false;
    let drag: number | null = null;
    let last = 0;
    let lastY = window.scrollY;
    let frame = 0;

    const paint = () => {
      list.style.transform = `translateZ(var(--r)) rotateY(${turn.current.toFixed(3)}deg)`;
      cells.forEach((c, i) => {
        const v = Math.abs(angleOf(i, turn.current)) < LIMIT ? "visible" : "hidden";
        if (c.style.visibility !== v) c.style.visibility = v;
      });
    };
    const tick = (t: number) => {
      const dt = Math.min(50, t - (last || t)) / 1000;
      last = t;
      const y = window.scrollY;
      const before = turn.current;
      if (!still) turn.current += (y - lastY) * 0.02;
      lastY = y;
      if (!still && !hold && !paused.current && drag === null) turn.current += SPEED * dt;
      const move = nudge.current * Math.min(1, dt * 6);
      nudge.current -= move;
      turn.current += move;
      if (turn.current !== before) paint();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame) return;
      last = 0;
      lastY = window.scrollY;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? start() : stop()));
    io.observe(el);

    const enter = (e: PointerEvent) => e.pointerType === "mouse" && (hold = true);
    const leave = () => {
      hold = false;
      drag = null;
    };
    const focusIn = () => (hold = true);
    const focusOut = () => (hold = false);
    const down = (e: PointerEvent) => {
      drag = e.clientX;
      dragged.current = false;
    };
    const moveTo = (e: PointerEvent) => {
      if (drag === null) return;
      const dx = e.clientX - drag;
      if (Math.abs(dx) > 4) dragged.current = true;
      drag = e.clientX;
      turn.current -= (dx / window.innerWidth) * 90;
      paint();
    };
    const up = () => (drag = null);
    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointerleave", leave);
    list.addEventListener("focusin", focusIn);
    list.addEventListener("focusout", focusOut);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", moveTo);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      stop();
      io.disconnect();
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointerleave", leave);
      list.removeEventListener("focusin", focusIn);
      list.removeEventListener("focusout", focusOut);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", moveTo);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const control = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-silver-300 text-ink-900 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white";
  return (
    <div role="group" aria-label="Packaging types">
      <div ref={root} className="curve" onDragStart={(e) => e.preventDefault()}>
        <ul ref={ring} className="curve-ring">
          {slots.map((item, i) => (
            <li key={i} className="curve-cell" style={{ transform: `rotateY(${-i * STEP}deg) translateZ(calc(var(--r) * -1))`, visibility: Math.abs(angleOf(i, 0)) < LIMIT ? "visible" : "hidden" }}>
              <Link
                href={item.href}
                draggable={false}
                onClick={(e) => {
                  if (dragged.current) e.preventDefault();
                }}
                className="group block h-full w-full focus-visible:shadow-[inset_0_0_0_4px_var(--orange-500)]"
              >
                <Image src={item.image} alt={item.alt} fill draggable={false} sizes="(min-width: 1024px) 20vw, 52vw" loading={Math.abs(angleOf(i, 0)) < 40 ? "eager" : "lazy"} className="-z-10 object-cover" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-x mt-5">
        <div className="flex items-center justify-between gap-4 pr-16 2xl:pr-0">
        <p className="text-sm text-ink-500">Drag to look around, or pick a photo to see that packaging.</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photos" onClick={() => (nudge.current -= STEP * 2)} className={control}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next photos" onClick={() => (nudge.current += STEP * 2)} className={control}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" aria-label={stopped ? "Play slider" : "Pause slider"} onClick={() => setStopped((s) => !s)} className={`${control} motion-reduce:hidden`}>
            {stopped ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
