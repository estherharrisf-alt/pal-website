import type { Metadata } from "next";
import { PayDues } from "@/components/app/profile-controls";
import { PaymentsTable } from "@/components/app/tables";
import { Lines, Meter, Panel, ScreenHead, SectionHead, twoColumns } from "@/components/app/ui";
import { daysBetween, longDate, percent, shortDate, TODAY, usd } from "@/content/sample/format";
import { me } from "@/content/sample/me";
import { DUES } from "@/content/sample/members";

export const metadata: Metadata = { title: "Dues, member portal demo" };

export default function Dues() {
  const used = percent(daysBetween(me.paidOn!, TODAY), daysBetween(me.paidOn!, me.renews!));
  return (
    <>
      <ScreenHead title="Dues" text="What you owe, what you have paid, and your receipts." />
      <Panel
        items={[
          { label: "Amount due for 2027", value: usd(me.dues), big: true },
          { label: "Due by", value: longDate(me.renews!) },
          { label: "Category", value: `Sample category ${me.category}` },
        ]}
        action={<PayDues />}
      />
      <div className={twoColumns}>
        <section>
          <SectionHead title="Payment history" />
          <PaymentsTable />
        </section>
        <div className="space-y-10">
          <section>
            <SectionHead title="Your membership year" />
            <p className="mb-3 text-ink2">{daysBetween(TODAY, me.renews!)} days until renewal</p>
            <Meter value={used} label={`${used}% of the membership year has passed`} />
            <p className="mt-2 flex justify-between text-base text-ink2">
              <span>{shortDate(me.paidOn!)}</span>
              <span>{shortDate(me.renews!)}</span>
            </p>
          </section>
          <section>
            <SectionHead title="Sample dues by category" />
            <Lines items={Object.entries(DUES).map(([c, v]) => ({ key: c, title: `Sample category ${c}`, end: `${usd(v)} a year` }))} />
          </section>
        </div>
      </div>
    </>
  );
}
