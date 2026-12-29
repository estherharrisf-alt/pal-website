"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { me } from "@/content/sample/me";
import { ADMIN_NAME } from "@/content/sample/members";
import { site } from "@/content/site/general";
import { Icon, type IconName } from "../icons";
import { SampleTag } from "../site";

type Tab = readonly [href: string, label: string, icon: IconName];
const areas = {
  member: {
    name: "Member portal",
    user: me.name,
    other: ["/dashboard", "View as an administrator"],
    tabs: [
      ["/portal", "Overview", "home"],
      ["/portal/dues", "Dues", "card"],
      ["/portal/events", "Events", "calendar"],
      ["/portal/library", "Library", "book"],
      ["/portal/profile", "Profile", "user"],
    ] as readonly Tab[],
  },
  admin: {
    name: "Management",
    user: `${ADMIN_NAME}, administrator`,
    other: ["/portal", "View as a member"],
    tabs: [
      ["/dashboard", "Overview", "home"],
      ["/dashboard/members", "Members", "users"],
      ["/dashboard/finances", "Finances", "card"],
      ["/dashboard/events", "Events", "calendar"],
      ["/dashboard/projects", "Projects", "flag"],
    ] as readonly Tab[],
  },
} as const;

export function AppShell({ area, children }: { area: keyof typeof areas; children: React.ReactNode }) {
  const path = usePathname();
  const a = areas[area];
  const here = (href: string) => (path === href ? "page" : undefined);

  return (
    <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      {/* Side menu on large screens, the same five links along the bottom on phones and tablets */}
      <nav aria-label={a.name} className="on-dark sticky top-0 hidden h-dvh flex-col overflow-y-auto bg-navy px-4 pb-6 pt-5 text-white lg:flex">
        <Link href="/" className="mb-6 flex items-center gap-3 rounded-md bg-white px-3 py-2.5 font-bold leading-tight text-navy no-underline">
          <img src="/img/mark.webp" alt="" width={138} height={190} className="h-12 w-auto" />
          <span>
            PAL
            <span className="block font-semibold text-ink2">{a.name}</span>
          </span>
        </Link>
        {a.tabs.map(([href, label, icon]) => (
          <Link
            key={href}
            href={href}
            aria-current={here(href)}
            className="mb-1 flex min-h-12 items-center gap-3 rounded-md px-3 font-semibold text-ondark no-underline transition-colors hover:bg-[#24397a] aria-[current]:bg-white aria-[current]:font-bold aria-[current]:text-navy"
          >
            <Icon name={icon} />
            {label}
          </Link>
        ))}
        <div className="mt-auto border-t border-[#4a5f96] pt-4 text-base">
          {[a.other, ["/", "Leave the demo"]].map(([href, label]) => (
            <Link key={href} href={href!} className="flex min-h-11 items-center px-3 underline decoration-[#7f90bd] underline-offset-4 hover:decoration-white">
              {label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="flex min-h-dvh min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex min-h-14 items-center gap-x-4 border-b border-line bg-white px-5 py-1.5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="PAL website" className="flex min-h-11 items-center lg:hidden">
            <img src="/img/mark.webp" alt="" width={138} height={190} className="h-10 w-auto" />
          </Link>
          <SampleTag />
          <span className="hidden text-base text-ink2 sm:inline">Every name and amount here is invented.</span>
          <span className="ml-auto hidden text-base font-semibold lg:inline">{a.user}</span>
          <Link href="/member-login" className="text-link ml-auto text-base lg:hidden">
            Switch view
          </Link>
        </header>
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[82rem] flex-1 px-5 pb-14 pt-7 sm:px-8 sm:pt-10 lg:px-12">
          {children}
        </main>
        <footer className="mx-5 border-t border-line pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-5 text-[0.95rem] text-ink2 sm:mx-8 lg:mx-12 lg:pb-8">
          {site.conceptLabel}. Sample data only. Every name and amount is invented.
        </footer>
      </div>

      <nav
        aria-label={`${a.name} sections`}
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-white px-1 pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {a.tabs.map(([href, label, icon]) => (
          <Link
            key={href}
            href={href}
            aria-current={here(href)}
            className="relative flex min-h-16 flex-col items-center justify-center gap-0.5 text-[0.8125rem] font-semibold text-ink2 no-underline before:absolute before:inset-x-2 before:top-[-1px] before:h-[3px] aria-[current]:font-bold aria-[current]:text-navy aria-[current]:before:bg-red min-[24rem]:text-sm"
          >
            <Icon name={icon} size={24} />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
