"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { BinokularMark } from "@/components/icons/binokular-mark";
import { cn } from "@/lib/utils";

/** One full turn of the spinner. The loader always stays up for at least one turn. */
const SPIN_DURATION_MS = 1800;
/** Never block the page longer than this, even if a navigation never finishes. */
const MAX_VISIBLE_MS = 10000;
/** Window event that shows the loader for navigations that do not start from a link click. */
const PAGE_TRANSITION_START_EVENT = "binokular:page-transition-start";

/**
 * Shows the page loader before a programmatic navigation (`router.push`, `router.replace`).
 * Link clicks are detected automatically; only code-driven navigation needs this. Client-only.
 */
export function startPageTransition() {
  window.dispatchEvent(new Event(PAGE_TRANSITION_START_EVENT));
}

/** True for a plain left click on a same-site link to a different page. */
function isPageNavigation(event: MouseEvent): boolean {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return false;
  const anchor = (event.target as Element | null)?.closest?.("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return false;
  if (
    (anchor.target && anchor.target !== "_self") ||
    anchor.hasAttribute("download")
  )
    return false;
  const url = new URL(anchor.href, window.location.href);
  return (
    url.origin === window.location.origin &&
    url.pathname !== window.location.pathname
  );
}

/**
 * When the loader first appeared on a full page load (reload or first visit): the browser's first paint.
 * If the page hydrates before anything is painted, the loader is about to appear, so count from now.
 */
function firstPaintTime(): number {
  const [firstPaint] = performance.getEntriesByType("paint");
  return firstPaint?.startTime ?? performance.now();
}

/**
 * Full-screen Binokular loader, shown on every full page load and every page change.
 * It stays until the new page is ready, and never shorter than one spinner turn.
 * Mounted once in `app/[locale]/layout.tsx`, so every page gets it.
 */
export function PageTransitionLoader() {
  const t = useTranslations("loader");
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  /** Bumped on every show so the spinner restarts its turn from the top. */
  const [cycle, setCycle] = useState(0);
  const shownAt = useRef<number | null>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const safetyTimer = useRef<number | undefined>(undefined);

  const show = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(safetyTimer.current);
    shownAt.current = performance.now();
    setCycle((current) => current + 1);
    setVisible(true);
    safetyTimer.current = window.setTimeout(
      () => setVisible(false),
      MAX_VISIBLE_MS,
    );
  }, []);

  // The new route has rendered (or the first page has hydrated): hide once a full turn has passed.
  useEffect(() => {
    shownAt.current ??= firstPaintTime();
    const elapsed = performance.now() - shownAt.current;
    hideTimer.current = window.setTimeout(
      () => setVisible(false),
      Math.max(0, SPIN_DURATION_MS - elapsed),
    );
    return () => window.clearTimeout(hideTimer.current);
  }, [pathname]);

  useEffect(() => {
    // Capture phase: next/link calls preventDefault in its own handler, so a bubbling listener could run too late.
    const onClick = (event: MouseEvent) => {
      if (isPageNavigation(event)) show();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener(PAGE_TRANSITION_START_EVENT, show);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(PAGE_TRANSITION_START_EVENT, show);
      window.clearTimeout(safetyTimer.current);
    };
  }, [show]);

  return (
    <>
      <div
        id="page-transition-loader"
        role="status"
        aria-live="polite"
        aria-hidden={!visible}
        className={cn(
          "fixed inset-0 z-9999 grid place-items-center bg-white transition-[opacity,visibility] duration-300",
          visible ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div
          key={cycle}
          className="relative size-[100px] rounded-full border-[2.4px] border-[#e6eeff]"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2.4px] animate-[spin_1.8s_ease-in-out_infinite] rounded-full border-[2.4px] border-transparent border-t-primary motion-reduce:animate-none"
          />
          <BinokularMark className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 animate-pulse text-primary motion-reduce:animate-none" />
        </div>
        <span className="sr-only">{visible ? t("label") : ""}</span>
      </div>
      {/* Without JavaScript nothing would hide the loader, so never show it. */}
      <noscript>
        <style>{"#page-transition-loader{display:none}"}</style>
      </noscript>
    </>
  );
}
