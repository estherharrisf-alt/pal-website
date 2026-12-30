import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site";

export const metadata: Metadata = { title: "Member area demo" };

const views = [
  {
    href: "/portal", label: "View as a member", card: "bg-red", heading: "Member portal",
    text: "See membership status, dues and receipts, events, the library and a profile.",
  },
  {
    href: "/dashboard", label: "View as an administrator", card: "bg-navy", heading: "Management dashboard",
    text: "See members, dues, donations, finances, event registrations and projects.",
  },
];

export default function MemberLogin() {
  return (
    <>
      <PageHead title="See the member area" intro="This is a demo with sample data. There is no account to create and no password to enter." />
      <div className="on-dark wrap grid gap-5 pb-16 pt-6 md:grid-cols-2 md:pb-24">
        {views.map((v) => (
          <section key={v.href} className={`flex flex-col items-start rounded-card rounded-tl-[5rem] px-7 pb-8 pt-12 text-white sm:px-10 sm:pb-10 lg:rounded-tl-[7rem] lg:pt-16 ${v.card}`}>
            <h2 className="text-[clamp(1.75rem,1.4rem+1.5vw,2.375rem)] font-extrabold leading-tight tracking-tight">{v.heading}</h2>
            <p className="mb-7 mt-2.5 text-lg">{v.text}</p>
            <Link href={v.href} className="btn btn-white mt-auto w-full sm:w-auto">{v.label}</Link>
          </section>
        ))}
      </div>
    </>
  );
}
