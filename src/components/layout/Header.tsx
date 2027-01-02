"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { whatsappMessage, whatsappUrl } from "@/config/site";
import { quoteHref } from "@/content/links";
import type { MenuId } from "@/content/menu";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { UtilityBar } from "./UtilityBar";

type NavItem = { label: string; href: string; menu?: MenuId; covers?: string[] };
const items: NavItem[] = [
  { label: "Packaging Design", href: "/packaging-design", menu: "design", covers: ["/packaging-design", "/pricing", "/services", "/packages"] },
  { label: "Boxes", href: "/boxes", menu: "boxes", covers: ["/boxes", "/rigid-boxes", "/printed-boxes", "/collapsible-rigid-boxes", "/materials", "/finishes", "/inserts"] },
  { label: "Industries", href: "/industries", menu: "industries" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog", menu: "blog", covers: ["/blog", "/glossary"] },
  { label: "About", href: "/about" },
];

const MOBILE_ID = "mobile-menu";
const PANEL_ID = "mega-menu";
const OPEN_DELAY = 120;
const CLOSE_DELAY = 250;
const isIn = (pathname: string, item: NavItem) => (item.covers ?? [item.href]).some((c) => pathname === c || pathname.startsWith(`${c}/`));

/*
 * The panels and their links are one separate chunk, fetched when the browser is idle or a pointer or
 * finger reaches the header. Until then every item is a plain link to its hub page.
 */
type Panels = { Mega: ComponentType<{ id: MenuId; pathname: string; onNavigate: () => void }>; Mobile: typeof import("./MobileMenu").default };
let loading: Promise<Panels> | null = null;
const loadPanels = () =>
  (loading ??= Promise.all([import("./MegaMenu"), import("./MobileMenu")]).then(
    ([a, b]) => ({ Mega: a.default, Mobile: b.default }),
    (e) => {
      loading = null; // a failed request can be tried again
      throw e;
    },
  ));

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [panels, setPanels] = useState<Panels | null>(null);
  // Menus remember the path they were opened on, so they close on navigation without an effect.
  const [menu, setMenu] = useState<{ id: MenuId; at: string; swap: boolean } | null>(null);
  const [mobileAt, setMobileAt] = useState<string | null>(null);
  const openId = panels && menu?.at === pathname ? menu.id : null;
  const mobileOpen = mobileAt === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const warm = useCallback(() => {
    loadPanels().then(setPanels, () => {});
  }, []);
  useEffect(() => {
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(warm, 2500);
      return () => clearTimeout(t);
    }
    const idle = window.requestIdleCallback(warm, { timeout: 4000 });
    return () => window.cancelIdleCallback(idle);
  }, [warm]);

  const clearTimers = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);
  useEffect(() => clearTimers, [clearTimers]);
  const close = useCallback(() => {
    clearTimers();
    setMenu(null);
  }, [clearTimers]);
  const open = useCallback((id: MenuId, swap: boolean) => {
    warm();
    setMenu({ id, at: pathname, swap });
  }, [pathname, warm]);
  const closeMobile = useCallback(() => setMobileAt(null), []);

  // Hover intent: open after 120ms, close 250ms after leaving. Moving from one open menu to another swaps at once.
  const hoverItem = (e: React.PointerEvent, id?: MenuId) => {
    if (e.pointerType === "touch") return;
    clearTimers();
    if (!id) {
      if (openId) closeTimer.current = setTimeout(() => setMenu(null), OPEN_DELAY);
      return;
    }
    if (openId === id) return;
    if (openId) open(id, true);
    else openTimer.current = setTimeout(() => open(id, false), OPEN_DELAY);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    clearTimers();
    closeTimer.current = setTimeout(() => setMenu(null), CLOSE_DELAY);
  };

  const focusPanel = () => requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${PANEL_ID} [aria-selected="true"], #${PANEL_ID} a[href]`)?.focus());

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      headerRef.current?.querySelector<HTMLButtonElement>(`[data-toggle="${openId}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    // Tabbing out of the panel closes it.
    const onFocus = (e: FocusEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("focusin", onFocus);
    };
  }, [openId, close]);

  const Mega = panels?.Mega;
  const Mobile = panels?.Mobile;
  const swap = Boolean(reduce || menu?.swap);

  return (
    <>
      <UtilityBar />
      <AnimatePresence>
        {openId && (
          <m.div key="overlay" aria-hidden="true" onClick={close} className="fixed inset-0 z-[90] hidden bg-ink-900/40 lg:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} />
        )}
      </AnimatePresence>
      <header ref={headerRef} onPointerEnter={warm} className="sticky top-0 z-[100] h-[var(--header-h)] border-b border-silver-100 bg-white">
        {/* The bar stays above the drawer, which slides in from under it. */}
        <div className="relative z-10 h-full bg-white">
          <div className="container-x grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 lg:grid-cols-[auto_1fr_auto] lg:gap-6 xl:gap-10">
            <div className="flex min-w-0 items-center justify-self-start" onPointerEnter={(e) => hoverItem(e)}>
              <Logo />
            </div>

            <nav aria-label="Main" className="hidden h-full justify-self-center lg:block" onPointerLeave={leave}>
              <ul className="flex h-full items-center">
                {items.map((item) => {
                  const active = isIn(pathname, item);
                  const isOpen = Boolean(item.menu) && openId === item.menu;
                  return (
                    <li key={item.href} className="relative flex h-full items-center px-1.5 xl:px-3" onPointerEnter={(e) => hoverItem(e, item.menu)}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn("flex h-full items-center whitespace-nowrap text-[15px] font-medium transition-colors hover:text-blue-600", active || isOpen ? "text-blue-600" : "text-ink-800", active && "font-semibold")}
                      >
                        {item.label}
                      </Link>
                      {item.menu && (
                        <button
                          type="button"
                          data-toggle={item.menu}
                          aria-label={`${item.label} menu`}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? PANEL_ID : undefined}
                          onClick={() => (isOpen ? close() : open(item.menu!, Boolean(openId)))}
                          onKeyDown={(e) => {
                            if (e.key !== "ArrowDown") return;
                            e.preventDefault();
                            open(item.menu!, Boolean(openId));
                            focusPanel();
                          }}
                          className={cn("inline-flex h-11 w-6 items-center justify-center transition-colors hover:text-blue-600", active || isOpen ? "text-blue-600" : "text-ink-800")}
                        >
                          <ChevronDown aria-hidden="true" className={cn("h-4 w-4 transition-transform duration-200", isOpen && "rotate-180")} />
                        </button>
                      )}
                      <span aria-hidden="true" className={cn("absolute inset-x-1.5 bottom-0 h-0.5 origin-left bg-blue-600 transition-transform duration-300 xl:inset-x-3", isOpen ? "scale-x-100" : "scale-x-0")} />
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5 justify-self-end" onPointerEnter={(e) => hoverItem(e)}>
              <a
                href={whatsappUrl(whatsappMessage()) ?? "/contact"}
                {...(whatsappUrl() ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="hidden h-10 items-center gap-2 rounded-full border border-silver-300 px-4 text-sm font-semibold text-ink-900 transition-colors hover:border-blue-600 xl:inline-flex"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                WhatsApp
              </a>
              {/* Wrapper controls visibility: the button's own inline-flex would override `hidden`. */}
              <div className="hidden sm:block">
                <Button href={quoteHref} arrow className="h-10 px-[18px] text-sm font-semibold [&_svg]:h-4 [&_svg]:w-4">
                  Get a Quote
                </Button>
              </div>
              <button
                ref={toggleRef}
                type="button"
                className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full text-ink-900 active:bg-silver-100 lg:hidden"
                aria-expanded={mobileOpen}
                aria-controls={mobileOpen ? MOBILE_ID : undefined}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onPointerDown={warm}
                onClick={() => {
                  warm();
                  setMobileAt(mobileOpen ? null : pathname);
                }}
              >
                <span aria-hidden="true" className="relative block h-4 w-6">
                  <span className={cn("absolute left-0 top-0 h-0.5 w-6 rounded bg-current transition-transform duration-300", mobileOpen && "translate-y-[7px] rotate-45")} />
                  <span className={cn("absolute left-0 top-[7px] h-0.5 w-6 origin-right rounded bg-current transition-transform duration-200", mobileOpen && "scale-x-0")} />
                  <span className={cn("absolute left-0 top-[14px] h-0.5 w-6 rounded bg-current transition-transform duration-300", mobileOpen ? "-translate-y-[7px] -rotate-45" : "origin-left scale-x-[0.66]")} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {openId && Mega && (
          <m.div
            key={openId}
            id={PANEL_ID}
            className="absolute inset-x-0 top-full hidden max-h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain bg-white shadow-md lg:block"
            onPointerEnter={clearTimers}
            onPointerLeave={leave}
            initial={swap ? false : { y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Mega id={openId} pathname={pathname} onNavigate={close} />
          </m.div>
        )}

        <AnimatePresence>{mobileOpen && Mobile && <Mobile key="mobile" id={MOBILE_ID} pathname={pathname} onClose={closeMobile} toggleRef={toggleRef} />}</AnimatePresence>
      </header>
    </>
  );
}
