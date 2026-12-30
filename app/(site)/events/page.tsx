import type { Metadata } from "next";
import { EventCards } from "@/components/event-card";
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
      <div className="wrap pb-16 pt-6 sm:pb-24">
        <p className="mb-6">
          <SampleTag>Sample events</SampleTag>
        </p>
        <EventCards events={events} level="h2" />
      </div>
    </>
  );
}
