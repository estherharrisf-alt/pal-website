import type { Metadata } from "next";
import Link from "next/link";
import { UpcomingShort } from "@/components/app/bookings";
import { PaymentsTable } from "@/components/app/tables";
import { Details, Lines, Panel, ScreenHead, SectionHead, twoColumns } from "@/components/app/ui";
import { attended } from "@/content/sample/events";
import { longDate, TODAY, usd } from "@/content/sample/format";
import { library } from "@/content/sample/library";
import { me } from "@/content/sample/me";

export const metadata: Metadata = { title: "Member portal demo" };

export default function PortalHome() {
  return (
    <>
      <ScreenHead title={`Welcome, ${me.name}`} text={`Your membership at a glance on ${longDate(TODAY)}.`} />
      <Panel
        items={[
          { label: "Membership", value: "Active", big: true },
          { label: "Renews on", value: longDate(me.renews!) },
          { label: "Dues for 2027", value: usd(me.dues) },
        ]}
        action={<Link href="/portal/dues" className="btn btn-white">See dues</Link>}
      />
      <div className={twoColumns}>
        <section>
          <SectionHead title="Upcoming events" link={{ href: "/portal/events", label: "All events" }} />
          <UpcomingShort />
        </section>
        <section>
          <SectionHead title="This year with PAL" />
          <Details
            items={[
              ["Member since", longDate(me.since)],
              ["Member number", me.number],
              ["Events attended in 2026", attended.length],
              ["Training hours in 2026", "18"],
              ["Library items opened", "11"],
            ]}
          />
        </section>
        <section>
          <SectionHead title="Recent payments" link={{ href: "/portal/dues", label: "Payment history" }} />
          <PaymentsTable compact />
        </section>
        <section>
          <SectionHead title="New in the library" link={{ href: "/portal/library", label: "Open library" }} />
          <Lines items={library.slice(0, 4).map((l) => ({ key: l.id, title: l.title, note: `${l.kind}, ${l.year}` }))} />
        </section>
      </div>
    </>
  );
}
