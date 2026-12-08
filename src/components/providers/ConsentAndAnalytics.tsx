"use client";

import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

const KEY = "consent";
export const OPEN_CONSENT_EVENT = "open-consent";
const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
/** Optional third-party chat widget script URL. Loaded only after consent, like GA4. */
const CHAT_SRC = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC;

type Choice = "granted" | "denied";

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Cookie banner (Accept / Decline). GA4 and any chat widget load only after the visitor
 * accepts, and only when their env variables are set. Declining keeps essential storage only.
 */
export function ConsentAndAnalytics() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  // Contact clicks (WhatsApp, phone, email) as GA4 events. trackEvent is a no-op until consent.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const method = href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : null;
      if (method) trackEvent("contact_click", { method, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const stored = read();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(stored);
    setOpen(stored === null);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const decide = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      // Storage blocked: the choice applies to this page view only.
    }
    setChoice(c);
    setOpen(false);
  };

  return (
    <>
      {CHAT_SRC && choice === "granted" && <Script src={CHAT_SRC} strategy="lazyOnload" />}
      {GA_ID && choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-label="Cookie preferences"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 z-[70] max-w-md rounded-2xl border border-silver-300 bg-white p-5 shadow-[0_12px_32px_rgb(17_17_17/0.12)] md:left-auto md:right-6 md:bottom-6"
          >
            <p className="font-heading font-bold">Cookies</p>
            <p className="mt-2 text-sm text-ink-500">
              We use essential storage to remember your quote. With your permission we also use analytics and chat tools. See our{" "}
              <Link href="/privacy" className="text-blue-600 underline">
                privacy policy
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={() => decide("granted")}>Accept</Button>
              <Button onClick={() => decide("denied")} variant="secondary">
                Decline
              </Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Footer link that reopens the cookie banner. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Cookie settings
    </button>
  );
}
