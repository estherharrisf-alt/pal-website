"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/site/general";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  // The menu belongs to the page it was opened on, so moving to a new page closes it.
  const open = openOn === path;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-2 py-2 min-[22.5rem]:gap-x-4 nav:flex-nowrap nav:py-3.5">
        <Link
          href="/"
          className="flex min-h-14 items-center gap-2 text-[0.8125rem] font-bold min-[22.5rem]:gap-2.5 leading-[1.12] no-underline min-[22.5rem]:text-base sm:text-lg"
        >
          <img src="/img/mark.webp" alt="" width={138} height={190} className="h-[3.25rem] w-auto nav:h-[3.75rem]" />
          <span>
            Pediatric Association
            <br />
            of Liberia
          </span>
        </Link>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpenOn(open ? null : path)}
          className="btn btn-line btn-small min-w-[4.75rem] px-3 nav:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} max-h-[calc(100dvh-4.5rem)] basis-full overflow-y-auto overscroll-contain pb-6 pt-2 nav:block nav:max-h-none nav:basis-auto nav:overflow-visible nav:p-0`}
        >
          <ul className="nav:flex nav:items-center nav:gap-[1.15rem] min-[85rem]:gap-6">
            {mainNav.map(({ href, label }) => {
              const here = path === href || path.startsWith(`${href}/`);
              return (
                <li key={href} className="border-b border-line nav:border-0">
                  <Link
                    href={href}
                    aria-current={here ? (path === href ? "page" : "true") : undefined}
                    onClick={() => setOpenOn(null)}
                    className="nav-link flex min-h-[3.25rem] items-center text-xl font-semibold after:!bottom-[-2px] after:!w-9 nav:min-h-11 nav:text-base nav:after:!bottom-1 nav:after:!w-full"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-5 nav:p-0">
              <Link href="/member-login" className="btn btn-red w-full nav:min-h-11 nav:px-5 nav:text-base">
                Member login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
