import { dayOf, MONTHS, monthOf, usd, weekday, yearOf } from "@/content/sample/format";
import type { SampleEvent } from "@/content/sample/events";

export function EventRow({ event: e, children, level: H = "h2" }: { event: SampleEvent; children: React.ReactNode; level?: "h2" | "h3" }) {
  return (
    <li className="grid gap-x-8 gap-y-3 sm:grid-cols-[8.5rem_minmax(0,1fr)] md:grid-cols-[8.5rem_minmax(0,1fr)_10.5rem]">
      <p className="flex items-baseline gap-2.5 font-semibold sm:block">
        <b className="text-[2.5rem] font-extrabold leading-none tracking-tight text-red sm:block sm:text-[2.75rem]">
          {dayOf(e.date)}
          {e.endDate && <span className="text-[1.75rem]">–{dayOf(e.endDate)}</span>}
        </b>
        {MONTHS[monthOf(e.date)]} {yearOf(e.date)}
      </p>
      <div>
        <H className="text-2xl font-bold leading-tight">{e.title}</H>
        <p className="my-1.5 text-ink2">{e.about}</p>
        <p className="text-base font-semibold">
          {weekday(e.date)}, {e.time}. {e.place}. {e.fee ? `${usd(e.fee)}.` : "Free."}
        </p>
      </div>
      <div className="sm:col-start-2 md:col-start-auto">{children}</div>
    </li>
  );
}
