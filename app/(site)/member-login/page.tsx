import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site";

export const metadata: Metadata = { title: "Member area demo" };

const views = [
  {
    href: "/portal", label: "View as a member", rule: "border-red", button: "btn-red", heading: "Member portal",
    text: "See membership status, dues and receipts, events, the library and a profile.",
  },
  {
    href: "/dashboard", label: "View as an administrator", rule: "border-navy", button: "btn-navy", heading: "Management dashboard",
    text: "See members, dues, donations, finances, event registrations and projects.",
  },
];

export default function MemberLogin() {
  return (
    <>
      <PageHead title="See the member area" intro="This is a demo with sample data. There is no account to create and no password to enter." />
      <div className="wrap grid gap-x-16 gap-y-10 pb-12 md:grid-cols-2 md:pb-24">
        {views.map((v) => (
          <section key={v.href} className={`flex flex-col items-start border-t-4 pt-6 ${v.rule}`}>
            <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight">{v.heading}</h2>
            <p className="mb-6 mt-2 text-lg text-ink2">{v.text}</p>
            <Link href={v.href} className={`btn mt-auto w-full sm:w-auto ${v.button}`}>{v.label}</Link>
          </section>
        ))}
      </div>
    </>
  );
}
