import Link from "next/link";
import { dayOf, MONTHS, monthOf, usd, weekday, yearOf } from "@/content/sample/format";
import type { SampleEvent } from "@/content/sample/events";

export function EventCards({ events, level: H = "h3" }: { events: readonly SampleEvent[]; level?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((e) => (
        <li key={e.id} className="flex flex-col rounded-card border-2 border-line p-6 sm:max-lg:last:odd:col-span-2">
          <p className="flex items-baseline gap-2.5 font-bold">
            <b className="text-[2.6rem] font-extrabold leading-none tracking-tight text-red">
              {dayOf(e.date)}
              {e.endDate && `–${dayOf(e.endDate)}`}
            </b>
            {MONTHS[monthOf(e.date)]} {yearOf(e.date)}
          </p>
          <H className="mt-3.5 text-[1.375rem] font-extrabold leading-tight">{e.title}</H>
          <p className="mb-3 mt-1.5 text-ink2">{e.about}</p>
          <p className="mb-5 text-base font-semibold">
            {weekday(e.date)}, {e.time}. {e.place}. {e.fee ? `${usd(e.fee)}.` : "Free."}
          </p>
          <Link href="/portal/events" aria-label={`Register for ${e.title} in the demo`} className="btn btn-line btn-small mt-auto self-start">
            Register
          </Link>
        </li>
      ))}
    </ul>
  );
}
