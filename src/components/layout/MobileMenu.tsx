"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { whatsappMessage, whatsappUrl } from "@/config/site";
import { quoteHref } from "@/content/links";
import { drawerLinks, menus, type Menu, type MenuId } from "@/content/menu";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { menuIcons } from "./menuIcons";

type MobileMenuProps = {
  id: string;
  pathname: string;
  onClose: () => void;
  /** The header's own menu button stays visible above the drawer and closes it. */
  toggleRef: RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EASE = [0.22, 1, 0.36, 1] as const;
const order: MenuId[] = ["design", "boxes", "industries", "blog"];
const startOf = (pathname: string, menu: Menu) => menu.covers.some((c) => pathname === c || pathname.startsWith(`${c}/`));

/** Second level: one menu with its groups as an accordion (a single group is simply listed). */
function Level({ menu, pathname, onBack, onClose }: { menu: Menu; pathname: string; onBack: () => void; onClose: () => void }) {
  const single = menu.groups.length === 1;
  const [open, setOpen] = useState<string | null>(() => menu.groups.find((g) => g.items.some((i) => i.href === pathname))?.id ?? menu.groups[0]!.id);
  return (
    <>
      <button type="button" data-first onClick={onBack} className="flex min-h-14 w-full items-center gap-3 border-b border-silver-300 text-left text-base font-semibold text-blue-600">
        <ArrowLeft aria-hidden="true" className="h-5 w-5" /> All menus
      </button>
      <Link href={menu.href} onClick={onClose} className="flex min-h-16 items-center justify-between gap-4 py-4 font-heading text-[28px] font-bold leading-tight text-ink-900">
        {menu.label}
        <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0 text-blue-600" />
      </Link>
      <ul className="border-t border-silver-300">
        {menu.groups.map((g) => {
          const isOpen = single || open === g.id;
          const Icon = menuIcons[g.icon];
          return (
            <li key={g.id} className={cn(!single && "border-b border-silver-300")}>
              {!single && (
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`m-${menu.id}-${g.id}`} onClick={() => setOpen(isOpen ? null : g.id)} className="flex min-h-16 w-full items-center gap-4 text-left">
                    <Icon aria-hidden="true" strokeWidth={1.6} className={cn("h-6 w-6 shrink-0 transition-colors", isOpen ? "text-blue-600" : "text-ink-500")} />
                    <span className="min-w-0 flex-1">
                      <span className={cn("block font-heading text-lg font-bold leading-snug", isOpen ? "text-blue-600" : "text-ink-900")}>{g.label}</span>
                      <span className="block text-sm text-ink-500">{g.text}</span>
                    </span>
                    <ChevronDown aria-hidden="true" className={cn("h-5 w-5 shrink-0 text-ink-500 transition-transform duration-300", isOpen && "rotate-180")} />
                  </button>
                </h3>
              )}
              {/* Height animates through grid rows; a closed group is inert, so it is skipped by keyboard and screen readers. */}
              <div id={`m-${menu.id}-${g.id}`} inert={!isOpen} className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <ul className="overflow-hidden">
                  {g.items.map((item) => {
                    const ItemIcon = item.icon ? menuIcons[item.icon] : null;
                    const current = item.href === pathname;
                    return (
                      <li key={item.href}>
                        <Link href={item.href} onClick={onClose} aria-current={current ? "page" : undefined} className="flex min-h-14 items-center gap-4 py-1.5 active:bg-silver-50">
                          {item.image && isOpen && (
                            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-silver-100">
                              <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
                            </span>
                          )}
                          {ItemIcon && <ItemIcon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6 shrink-0 text-ink-500" />}
                          <span className={cn("min-w-0", !item.image && !ItemIcon && "pl-10")}>
                            <span className={cn("block text-base font-semibold leading-snug", current ? "text-blue-600" : "text-ink-900")}>{item.label}</span>
                            <span className="block text-sm leading-snug text-ink-500">{item.text}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link href={g.all.href} onClick={onClose} className={cn("mb-3 flex min-h-12 items-center gap-1.5 font-semibold text-blue-600", !g.items[0]?.image && !g.items[0]?.icon && "pl-10")}>
                      {g.all.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/**
 * Mobile and tablet menu: a drawer that slides in under the header, full width on phones and 26rem wide above that.
 * The first level lists the four menus and the company pages; choosing a menu slides to its own screen.
 */
export default function MobileMenu({ id, pathname, onClose, toggleRef }: MobileMenuProps) {
  const reduce = useReducedMotion();
  const drawer = useRef<HTMLDivElement>(null);
  const [level, setLevel] = useState<MenuId | null>(null);
  const last = useRef<MenuId | null>(null);
  const [top] = useState(() => Math.max(0, Math.round(document.querySelector("header")!.getBoundingClientRect().bottom)));
  const wa = whatsappUrl(whatsappMessage());

  const go = (next: MenuId | null) => {
    if (next) last.current = next;
    setLevel(next);
  };

  // Focus follows the level: to Back when going in, to the row that was opened when coming back.
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    const t = setTimeout(() => drawer.current?.querySelector<HTMLElement>(level ? "[data-first]" : `[data-menu="${last.current}"]`)?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [level]);

  // Lock the page behind, keep Tab between the menu button and the drawer; Escape goes back one level, then closes.
  useEffect(() => {
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = before;
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (level) setLevel(null);
        else {
          onClose();
          toggleRef.current?.focus();
        }
        return;
      }
      if (e.key !== "Tab" || !drawer.current) return;
      const nodes = [toggleRef.current, ...[...drawer.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => !n.closest("[inert]") && n.offsetParent)].filter((n): n is HTMLElement => Boolean(n));
      const at = nodes.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? nodes.length - 1 : at - 1) : at === nodes.length - 1 ? 0 : at + 1;
      e.preventDefault();
      nodes[next]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [level, onClose, toggleRef]);

  const slide = reduce ? 0 : 1;
  return (
    <div className="lg:hidden">
      <m.div aria-hidden="true" onClick={onClose} className="fixed inset-x-0 bottom-0 bg-ink-900/50" style={{ top }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.25 }} />
      <m.div
        ref={drawer}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed bottom-0 right-0 flex w-full flex-col overflow-hidden bg-white sm:w-[26rem]"
        style={{ top }}
        initial={{ x: slide ? "100%" : 0 }}
        animate={{ x: 0 }}
        exit={{ x: slide ? "100%" : 0, opacity: slide ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
      >
        <nav aria-label="Main" className="relative flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <m.div
              key={level ?? "root"}
              className="absolute inset-0 overflow-y-auto overscroll-contain px-5 pb-8 sm:px-7"
              initial={{ x: slide * (level ? 60 : -60), opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: slide * (level ? -60 : 60), opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
            >
              {level ? (
                <Level menu={menus[level]} pathname={pathname} onBack={() => go(null)} onClose={onClose} />
              ) : (
                <>
                  <ul>
                    {order.map((key) => (
                      <li key={key} className="border-b border-silver-300">
                        <button type="button" data-menu={key} onClick={() => go(key)} className="flex min-h-[4.5rem] w-full items-center justify-between gap-4 text-left">
                          <span className={cn("font-heading text-[26px] font-bold leading-tight", startOf(pathname, menus[key]) ? "text-blue-600" : "text-ink-900")}>{menus[key].label}</span>
                          <ChevronRight aria-hidden="true" className="h-6 w-6 shrink-0 text-blue-600" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 grid grid-cols-2 gap-x-6">
                    {drawerLinks.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={onClose} aria-current={pathname === l.href ? "page" : undefined} className={cn("flex min-h-12 items-center text-[17px] font-medium", pathname === l.href ? "text-blue-600" : "text-ink-900")}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </m.div>
          </AnimatePresence>
        </nav>
        <div className="flex shrink-0 gap-3 border-t border-silver-300 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
          <Button href={quoteHref} onClick={onClose} size="lg" arrow className="flex-1">
            Get a Quote
          </Button>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-blue-600 text-blue-600">
              <MessageCircle aria-hidden="true" className="h-6 w-6" />
            </a>
          )}
        </div>
      </m.div>
    </div>
  );
}
