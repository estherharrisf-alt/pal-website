import type { Metadata } from "next";
import Link from "next/link";
import { EventRow } from "@/components/event-row";
import { PageHead, SampleTag } from "@/components/site";
import { events } from "@/content/sample/events";

export const metadata: Metadata = { title: "Events" };

export default function Events() {
  return (
    <>
      <PageHead
        title="Conferences, workshops and training"
        intro="A place for PAL’s calendar. The events below are samples to show the layout, not real dates."
      />
      <div className="wrap pb-8 sm:pb-16">
        <p className="mb-7">
          <SampleTag>Sample events</SampleTag>
        </p>
        <ul className="rows">
          {events.map((e) => (
            <EventRow key={e.id} event={e}>
              <Link href="/portal/events" aria-label={`Register for ${e.title} in the demo`} className="btn btn-line btn-small w-full sm:w-auto md:w-full">
                Register
              </Link>
            </EventRow>
          ))}
        </ul>
      </div>
    </>
  );
}
