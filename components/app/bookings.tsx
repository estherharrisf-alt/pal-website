"use client";

import { createContext, useContext, useState } from "react";
import { attended, eventDates, events, type SampleEvent } from "@/content/sample/events";
import { longDate, shortDate, weekday } from "@/content/sample/format";
import { EventRow } from "../event-row";
import { Lines, SectionHead, Status } from "./ui";

const START: ReadonlySet<string> = new Set(["conference"]);
const Bookings = createContext<{ booked: ReadonlySet<string>; toggle: (e: SampleEvent) => void; said: string } | null>(null);

/** Bookings last while the demo is open. Nothing is stored. */
export function BookingsProvider({ children }: { children: React.ReactNode }) {
  const [booked, setBooked] = useState(START);
  const [said, setSaid] = useState("");
  const toggle = (e: SampleEvent) => {
    const next = new Set(booked);
    const had = next.delete(e.id);
    if (!had) next.add(e.id);
    setBooked(next);
    setSaid(had ? `Your place at ${e.title} is cancelled.` : `You are registered for ${e.title}.`);
  };
  return <Bookings value={{ booked, toggle, said }}>{children}</Bookings>;
}

const useBookings = () => {
  const b = useContext(Bookings);
  if (!b) throw new Error("BookingsProvider is missing");
  return b;
};
const placesLeft = (e: SampleEvent, mine: boolean) => e.capacity - e.booked + (START.has(e.id) ? 1 : 0) - (mine ? 1 : 0);

export function UpcomingShort() {
  const { booked, toggle, said } = useBookings();
  return (
    <>
      <Lines
        items={events.slice(0, 4).map((e) => ({
          key: e.id,
          title: e.title,
          note: `${weekday(e.date)}, ${longDate(e.date)}`,
          end: booked.has(e.id) ? (
            <Status>Registered</Status>
          ) : (
            <button type="button" onClick={() => toggle(e)} aria-label={`Register for ${e.title}`} className="text-link text-base">
              Register
            </button>
          ),
        }))}
      />
      <p role="status" className="sr-only">{said}</p>
    </>
  );
}

export function EventBooking() {
  const { booked, toggle, said } = useBookings();
  const mine = events.filter((e) => booked.has(e.id));
  return (
    <>
      <section>
        <SectionHead title="Your registrations" />
        {mine.length ? (
          <Lines items={mine.map((e) => ({ key: e.id, title: e.title, note: `${eventDates(e)}. ${e.place}`, end: <Status>Registered</Status> }))} />
        ) : (
          <p className="border-y border-line-soft py-5 text-ink2">Nothing booked yet. Choose an event below.</p>
        )}
        <p role="status" className={said ? "mt-3 text-base font-semibold" : ""}>{said}</p>
      </section>
      <section className="mt-8">
        <div className="mb-6">
          <SectionHead title="Upcoming events" />
        </div>
        <ul className="rows">
          {events.map((e) => {
            const has = booked.has(e.id);
            return (
              <EventRow key={e.id} event={e} level="h3">
                <button type="button" onClick={() => toggle(e)} aria-label={`${has ? "Cancel my place at" : "Register for"} ${e.title}`} className={`btn btn-small w-full ${has ? "btn-line" : "btn-red"}`}>
                  {has ? "Cancel my place" : "Register"}
                </button>
                <p className="mt-1.5 text-base text-ink2 md:text-center">{placesLeft(e, has)} places left</p>
              </EventRow>
            );
          })}
        </ul>
      </section>
      <section className="mt-12">
        <SectionHead title="Events you attended" />
        <Lines items={attended.map((a) => ({ key: a.title, title: a.title, note: a.kind, end: shortDate(a.date) }))} />
      </section>
    </>
  );
}
