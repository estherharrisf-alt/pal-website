// The invented member shown in the portal demo.
import type { IsoDate } from "./format";
import { members } from "./members";

export const me = members[0]!;

export type Payment = { id: string; title: string; kind: "Dues" | "Event fee"; amount: number; date: IsoDate };

export const myPayments: readonly Payment[] = [
  { id: "PAL-SR-0109", title: "Membership dues 2026", kind: "Dues", amount: 100, date: me.paidOn! },
  { id: "PAL-SR-0092", title: "Sample midyear training fee", kind: "Event fee", amount: 15, date: "2025-06-10" },
  { id: "PAL-SR-0088", title: "Sample conference fee 2025", kind: "Event fee", amount: 40, date: "2025-03-12" },
  { id: "PAL-SR-0071", title: "Membership dues 2025", kind: "Dues", amount: 100, date: "2025-01-14" },
  { id: "PAL-SR-0059", title: "Sample workshop fee", kind: "Event fee", amount: 20, date: "2024-09-05" },
  { id: "PAL-SR-0044", title: "Sample conference fee 2024", kind: "Event fee", amount: 40, date: "2024-03-08" },
  { id: "PAL-SR-0038", title: "Membership dues 2024", kind: "Dues", amount: 100, date: "2024-01-17" },
  { id: "PAL-SR-0021", title: "Sample training fee", kind: "Event fee", amount: 10, date: "2023-07-20" },
  { id: "PAL-SR-0012", title: "Membership dues 2023", kind: "Dues", amount: 100, date: "2023-01-16" },
  { id: "PAL-SR-0003", title: "Membership dues 2022", kind: "Dues", amount: 100, date: me.since },
];

export const reminders = [
  { id: "renewal", title: "Renewal reminder", text: "30 days before the renewal date", on: true },
  { id: "events", title: "Event reminder", text: "Two days before an event you booked", on: true },
  { id: "library", title: "Library updates", text: "When a new title is added", on: false },
] as const;
