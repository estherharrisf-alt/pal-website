import type { Metadata } from "next";
import { RegistrationsTable } from "@/components/app/tables";
import { Figures, Meter, ScreenHead, SectionHead } from "@/components/app/ui";
import { eventDates, events } from "@/content/sample/events";
import { percent, sum, usd } from "@/content/sample/format";

export const metadata: Metadata = { title: "Events, dashboard demo" };

export default function DashboardEvents() {
  return (
    <>
      <ScreenHead title="Events" text="Places taken at each upcoming event, and everyone who has registered." />
      <Figures
        items={[
          { label: "Upcoming events", value: events.length, note: "January to May 2027" },
          { label: "Registrations", value: sum(events, (e) => e.booked), note: `of ${sum(events, (e) => e.capacity)} places` },
          { label: "Fees expected", value: usd(sum(events, (e) => e.booked * e.fee)), note: "If everyone pays" },
          { label: "Nearly full", value: events.filter((e) => e.booked / e.capacity > 0.8).length, note: "Over 80% booked" },
        ]}
      />
      <section className="mt-10 sm:mt-12">
        <SectionHead title="Places taken" />
        <ul className="border-t border-line-soft">
          {events.map((e) => (
            <li key={e.id} className="grid items-center gap-x-10 gap-y-2.5 border-b border-line-soft py-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div>
                <h3 className="text-lg font-bold leading-snug">{e.title}</h3>
                <p className="text-base text-ink2">{e.kind}, {eventDates(e)}. {e.place}.</p>
              </div>
              <div>
                <p className="mb-1.5 flex justify-between text-base">
                  <span className="font-semibold">{e.booked} of {e.capacity} places taken</span>
                  <span className="text-ink2">{e.fee ? `${usd(e.fee)} each` : "Free"}</span>
                </p>
                <Meter value={percent(e.booked, e.capacity)} label={`${e.booked} of ${e.capacity} places taken`} />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-14">
        <SectionHead title="Everyone registered" />
        <RegistrationsTable />
      </section>
    </>
  );
}
