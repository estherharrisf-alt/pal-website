import Link from "next/link";
import { contact, footerNav, site } from "@/content/site/general";

export function Footer() {
  return (
    <footer className="wrap pb-9 pt-14 text-base sm:pt-16">
      <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-10 lg:grid-cols-[15rem_1fr_1fr_1.1fr] lg:gap-12">
        <img
          src="/img/logo.webp"
          alt={`${site.name}, ${site.tagline}`}
          width={480}
          height={332}
          loading="lazy"
          className="col-span-2 h-auto w-52 sm:col-span-1 sm:w-56"
        />
        <div>
          <h2 className="mb-2 text-lg font-bold">Contact</h2>
          <ul className="space-y-1.5">
            <li>{contact.address}</li>
            <li>{contact.phone}</li>
            <li>{contact.email}</li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-0.5 text-lg font-bold">Visit</h2>
          <ul>
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center underline decoration-line decoration-2 underline-offset-4 hover:decoration-red">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 sm:col-span-1">
          <h2 className="mb-2 text-lg font-bold">Support children’s health</h2>
          <p className="mb-4 text-ink2">Partner with PAL or give to a program.</p>
          <Link href="/contact#donate" className="btn btn-line btn-small">
            Donate or partner
          </Link>
        </div>
      </div>
      <p className="mt-10 border-t border-line pt-6 text-[0.95rem] text-ink2">
        {site.copyright} {site.conceptLabel}.
      </p>
    </footer>
  );
}
