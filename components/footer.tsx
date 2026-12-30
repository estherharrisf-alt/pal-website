import Link from "next/link";
import { contact, footerNav, site } from "@/content/site/general";

export function Footer() {
  return (
    <footer className="on-dark bg-navy-deep pb-9 pt-14 text-base text-ondark">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-10 lg:grid-cols-[15rem_1fr_1fr_1.1fr] lg:gap-12">
          <div className="col-span-2 sm:col-span-1">
            <img
              src="/img/logo.webp"
              alt={`${site.name}, ${site.tagline}`}
              width={480}
              height={332}
              loading="lazy"
              className="h-auto w-48 rounded-lg bg-white px-4 py-3"
            />
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-white">Contact</h2>
            <ul className="space-y-1.5">
              <li>{contact.address}</li>
              <li>{contact.phone}</li>
              <li>{contact.email}</li>
            </ul>
          </div>
          <nav aria-label="Footer">
            <h2 className="mb-0.5 text-lg font-bold text-white">Visit</h2>
            <ul>
              {footerNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center underline decoration-[#7f90bd] underline-offset-4 hover:decoration-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="mb-2 text-lg font-bold text-white">Support children’s health</h2>
            <p className="mb-4">Partner with PAL or give to a program.</p>
            <Link href="/contact#donate" className="btn btn-ghost btn-small">
              Donate or partner
            </Link>
          </div>
        </div>
        <p className="mt-10 border-t border-[#33467c] pt-6">
          {site.copyright} {site.conceptLabel}.
        </p>
      </div>
    </footer>
  );
}
