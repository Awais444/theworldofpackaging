"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { menus, type MenuEntry, type MenuGroup, type MenuId } from "@/content/menu";
import { quoteHref } from "@/content/links";
import { cn } from "@/lib/utils";
import { menuIcons } from "./menuIcons";

/** The pointer often cuts across other rows on its way to the links, so a row must be held briefly before it opens. */
const RAIL_DELAY = 90;
const FOCUSABLE = "a[href], button:not([disabled])";

function Entry({ item, current, onNavigate }: { item: MenuEntry; current: boolean; onNavigate: () => void }) {
  const Icon = item.icon ? menuIcons[item.icon] : null;
  return (
    <Link href={item.href} onClick={onNavigate} aria-current={current ? "page" : undefined} className="group/entry flex items-center gap-3.5 rounded-lg py-2 pr-2 outline-offset-2">
      {item.image && (
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-silver-100">
          <Image src={item.image} alt="" fill sizes="48px" className="object-cover transition-transform duration-300 group-hover/entry:scale-110" />
        </span>
      )}
      {Icon && <Icon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6 shrink-0 text-ink-500 transition-colors group-hover/entry:text-blue-600" />}
      <span className="min-w-0">
        <span className={cn("block text-[15px] font-semibold leading-snug transition-colors group-hover/entry:text-blue-600", current ? "text-blue-600" : "text-ink-900")}>{item.label}</span>
        <span className="block text-[13px] leading-snug text-ink-500">{item.text}</span>
      </span>
    </Link>
  );
}

function Feature({ group, onNavigate }: { group: MenuGroup; onNavigate: () => void }) {
  const f = group.feature;
  return (
    <Link href={f.href} onClick={onNavigate} className="group/feature block rounded-2xl outline-offset-4">
      <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-silver-100">
        <Image src={f.image} alt={f.alt} fill sizes="280px" className="object-cover transition-transform duration-500 group-hover/feature:scale-105" />
      </span>
      <span className="mt-4 block font-heading text-lg font-bold leading-snug text-ink-900">{f.title}</span>
      <span className="mt-1 block text-sm text-ink-500">{f.text}</span>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
        {f.cta} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/feature:translate-x-1" />
      </span>
    </Link>
  );
}

/** Up and down move through the links, left and right between the rail and the links. */
function onArrows(e: KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const cols = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-col]")].filter((c) => !c.closest("[inert]"));
  const ci = cols.findIndex((c) => c.contains(document.activeElement));
  if (ci < 0) return;
  e.preventDefault();
  const across = e.key === "ArrowLeft" || e.key === "ArrowRight";
  const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
  const list = [...cols[across ? (ci + step + cols.length) % cols.length : ci]!.querySelectorAll<HTMLElement>(FOCUSABLE)];
  const at = list.indexOf(document.activeElement as HTMLElement);
  const target = across ? (list.find((el) => el.getAttribute("aria-selected") === "true") ?? list[0]) : list[(at + step + list.length) % list.length];
  target?.focus();
}

/**
 * One menu panel: a rail of groups, the links of the active group and one featured page.
 * Every group is laid out in the same grid cell, so the panel keeps one height while groups change.
 */
export default function MegaMenu({ id, pathname, onNavigate }: { id: MenuId; pathname: string; onNavigate: () => void }) {
  const menu = menus[id];
  // Open on the group that holds the current page.
  const [active, setActive] = useState(() => (menu.groups.find((g) => g.items.some((i) => i.href === pathname)) ?? menu.groups[0]!).id);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  useEffect(() => stop, []);
  const hasRail = menu.groups.length > 1;

  return (
    <div onKeyDown={onArrows}>
      <div className={cn("container-x grid gap-8 py-8 xl:gap-12", hasRail && "grid-cols-[15rem_1fr] xl:grid-cols-[17rem_1fr]")}>
        {hasRail && (
          <ul role="tablist" aria-label={`${menu.label} sections`} aria-orientation="vertical" data-col className="border-r border-silver-300 pr-6">
            {menu.groups.map((g) => {
              const Icon = menuIcons[g.icon];
              const on = g.id === active;
              return (
                <li key={g.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${id}-${g.id}`}
                    aria-selected={on}
                    aria-controls={`pane-${id}-${g.id}`}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "touch") return;
                      stop();
                      timer.current = setTimeout(() => setActive(g.id), RAIL_DELAY);
                    }}
                    onPointerLeave={stop}
                    onFocus={() => setActive(g.id)}
                    onClick={() => setActive(g.id)}
                    className="group/rail relative flex w-full items-center gap-3.5 rounded-lg py-3 text-left"
                  >
                    <Icon aria-hidden="true" strokeWidth={1.6} className={cn("h-6 w-6 shrink-0 transition-colors", on ? "text-blue-600" : "text-ink-500")} />
                    <span className="min-w-0">
                      <span className={cn("block font-heading text-[17px] font-bold leading-snug transition-colors", on ? "text-blue-600" : "text-ink-900")}>{g.label}</span>
                      <span className="block text-[13px] leading-snug text-ink-500">{g.text}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className={cn("ml-auto h-4 w-4 shrink-0 text-blue-600 transition-[opacity,transform] duration-200", on ? "opacity-100" : "-translate-x-2 opacity-0")} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="grid">
          {menu.groups.map((g) => {
            const on = g.id === active;
            return (
              <div
                key={g.id}
                id={`pane-${id}-${g.id}`}
                {...(hasRail ? { role: "tabpanel", "aria-labelledby": `tab-${id}-${g.id}` } : {})}
                inert={!on}
                className={cn("col-start-1 row-start-1 grid grid-cols-[1fr_15rem] gap-8 xl:grid-cols-[1fr_17.5rem] xl:gap-12", on ? "menu-pane" : "invisible")}
              >
                <div data-col>
                  <ul className={cn("grid content-start gap-x-6", hasRail ? "grid-cols-2" : "grid-cols-3")}>
                    {g.items.map((item) => (
                      <li key={item.href}>
                        <Entry item={item} current={item.href === pathname} onNavigate={onNavigate} />
                      </li>
                    ))}
                  </ul>
                  <Link href={g.all.href} onClick={onNavigate} className="group/all mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue-600">
                    {g.all.label} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/all:translate-x-1" />
                  </Link>
                </div>
                <div data-col>
                  <Feature group={g} onNavigate={onNavigate} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-silver-300">
        <div data-col className="container-x flex min-h-14 items-center gap-8 text-sm font-semibold">
          {menu.quick.map((l) => (
            <Link key={l.href} href={l.href} onClick={onNavigate} className="py-2 text-ink-900 transition-colors hover:text-blue-600">
              {l.label}
            </Link>
          ))}
          <Link href={quoteHref} onClick={onNavigate} className="ml-auto py-2 text-blue-600 hover:underline">
            Get a free quote
          </Link>
        </div>
      </div>
    </div>
  );
}
