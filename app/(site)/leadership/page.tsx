import type { Metadata } from "next";
import { Officers, PageHead } from "@/components/site";
import { board } from "@/content/site/leadership";

export const metadata: Metadata = { title: "Leadership" };

export default function Leadership() {
  return (
    <>
      <PageHead title="The people leading PAL" intro="Five officers and three board members guide the association’s work." stack />
      <section className="wrap">
        <h2 className="mb-6 text-section sm:mb-8">Officers</h2>
        <Officers />
      </section>
      <section className="wrap split band">
        <h2 className="text-section">Board members</h2>
        <ul className="rows">
          {board.map((b) => (
            <li key={b} className="text-[1.375rem] font-bold leading-snug tracking-tight sm:text-[1.625rem]">{b}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
