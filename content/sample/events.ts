// Invented events, used to show the layout. None of these dates are real.
import { iso, longDate, dayOf, two, MONTHS, monthOf, yearOf, type IsoDate } from "./format";
import { fullMembers } from "./members";

export type SampleEvent = {
  id: string;
  title: string;
  kind: "Training" | "Workshop" | "Conference" | "Outreach";
  date: IsoDate;
  endDate?: IsoDate;
  time: string;
  place: string;
  capacity: number;
  booked: number;
  fee: number;
  about: string;
};

export const events: readonly SampleEvent[] = [
  {
    id: "vaccine-conversations", title: "Talking with families about vaccines", kind: "Training", date: "2027-01-23",
    time: "9:00 am to 1:00 pm", place: "Sample venue, Monrovia", capacity: 30, booked: 26, fee: 0,
    about: "Practice answering common questions from caregivers, with role play and group discussion.",
  },
  {
    id: "newborn-care", title: "Newborn care skills workshop", kind: "Workshop", date: "2027-02-13",
    time: "8:30 am to 4:00 pm", place: "Sample training room, Gbarnga", capacity: 30, booked: 22, fee: 15,
    about: "A hands-on day for staff who care for newborns, led by sample facilitators.",
  },
  {
    id: "conference", title: "Annual scientific conference", kind: "Conference", date: "2027-03-18", endDate: "2027-03-19",
    time: "9:00 am to 5:00 pm", place: "Sample conference hall, Monrovia", capacity: 60, booked: 38, fee: 40,
    about: "Two days of talks, research posters and the annual members’ meeting.",
  },
  {
    id: "research-methods", title: "Research methods short course", kind: "Training", date: "2027-04-24",
    time: "10:00 am to 3:00 pm", place: "Online, sample link", capacity: 25, booked: 11, fee: 10,
    about: "How to plan a small clinical study and write up what you find.",
  },
  {
    id: "outreach-day", title: "Community outreach day", kind: "Outreach", date: "2027-05-08",
    time: "8:00 am to 2:00 pm", place: "Sample market, Paynesville", capacity: 40, booked: 17, fee: 0,
    about: "Join the team to speak with caregivers at a local market.",
  },
];

export const eventDates = (e: SampleEvent) =>
  e.endDate
    ? `${MONTHS[monthOf(e.date)]} ${dayOf(e.date)} to ${dayOf(e.endDate)}, ${yearOf(e.date)}`
    : longDate(e.date);

export const attended = [
  { title: "Sample case review evening", kind: "Workshop", date: "2026-11-13" },
  { title: "Sample outreach planning meeting", kind: "Meeting", date: "2026-09-18" },
  { title: "Sample midyear training", kind: "Training", date: "2026-06-12" },
] as const;

export type Registration = {
  id: string;
  person: string;
  profession: string;
  event: string;
  registeredOn: IsoDate;
  payment: "Paid" | "Not paid" | "Free";
  fee: number;
};

/** One row for each booked place, so the counts above and the table always match. */
export const registrations: readonly Registration[] = events.flatMap((e, k) =>
  Array.from({ length: e.booked }, (_, i) => {
    // The signed-in sample member starts out booked on the conference only.
    const pool = e.id === "conference" ? fullMembers : fullMembers.slice(1);
    const m = pool[(i * (e.id === "conference" ? 1 : 3) + k * 4 * (e.id === "conference" ? 0 : 1)) % pool.length]!;
    return {
      id: `${e.id}-${two(i + 1)}`,
      person: m.name,
      profession: m.profession,
      event: e.title,
      registeredOn: iso(2026, 11 + ((i + k) % 2), 1 + ((i * 5 + k * 3) % 28)),
      payment: e.fee === 0 ? ("Free" as const) : (i + k) % 4 === 0 ? ("Not paid" as const) : ("Paid" as const),
      fee: e.fee,
    };
  }),
);
