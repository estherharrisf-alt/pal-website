import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageHead } from "@/components/site";
import { mainNav } from "@/content/site/general";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <PageHead title="We cannot find that page" intro="The link may be old or mistyped. These pages are a good place to start.">
          <ul className="mt-7 max-w-xl border-b border-[#4a5f96]">
            {mainNav.slice(0, 4).map((l) => (
              <li key={l.href} className="border-t border-[#4a5f96]">
                <Link href={l.href} className="flex min-h-14 items-center text-xl font-bold hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="btn btn-red mt-8">Go to the homepage</Link>
        </PageHead>
      </main>
      <Footer />
    </>
  );
}
