"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lets sections marked with data-reveal rise in as they enter the screen.
 * Only sections still below the screen are hidden, so nothing flashes and
 * everything stays visible when JavaScript does not run.
 */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.rise = "done";
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of waiting) {
      el.dataset.rise = "wait";
      seen.observe(el);
    }
    const showAll = () => waiting.forEach((el) => (el.dataset.rise = "done"));
    addEventListener("beforeprint", showAll);
    return () => {
      seen.disconnect();
      removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, [path]);
  return null;
}
