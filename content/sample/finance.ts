// Invented figures. Every total is worked out from these records, so all screens agree.
import { iso, MONTHS, monthOf, sum, type IsoDate } from "./format";
import { fullMembers, members } from "./members";

export type Entry = {
  id: string;
  date: IsoDate;
  flow: "Income" | "Expense";
  category: string;
  detail: string;
  amount: number;
};

const dues: Entry[] = members.flatMap((m) =>
  m.paidOn
    ? [{ id: `d${m.id}`, date: m.paidOn, flow: "Income", category: "Membership dues", detail: m.name, amount: m.dues }]
    : [],
);

const DONORS = ["Cynthia Barlea", "Robert Kamara", "Evelyn Siaway", "Harold Swaray", "Lydia Karpeh", "Marcus Goll", "Sarah Vonleh", "Philip Jallah"] as const;
const DONATIONS: readonly [month: number, day: number, amount: number][] = [
  [1, 20, 1200], [2, 14, 350], [3, 9, 2000], [4, 22, 150], [5, 6, 900], [6, 18, 500],
  [7, 11, 1800], [8, 25, 250], [9, 16, 750], [10, 8, 1500], [11, 14, 2200], [12, 3, 650],
];
const donations: Entry[] = DONATIONS.map(([m, d, amount], i) => ({
  id: `g${i}`, date: iso(2026, m, d), flow: "Income", category: "Donations", detail: DONORS[i % DONORS.length]!, amount,
}));

const FEES: readonly [number, number, number][] = [[3, 20, 840], [6, 12, 520], [9, 18, 680], [11, 13, 460]];
const PAST_EVENTS = ["Sample conference 2026", "Sample midyear training", "Sample outreach planning meeting", "Sample case review evening"] as const;
const fees: Entry[] = FEES.map(([m, d, amount], i) => ({
  id: `f${i}`, date: iso(2026, m, d), flow: "Income", category: "Event fees", detail: PAST_EVENTS[i]!, amount,
}));

export const EXPENSE_CATEGORIES = [
  "Community outreach", "Training and workshops", "Printing and materials", "Transport", "Office and administration",
] as const;
/** What was paid for in each category, so no real business is named */
const PAID_FOR: readonly (readonly string[])[] = [
  ["Outreach supplies", "Market stall hire", "Radio announcements"],
  ["Training room hire", "Workshop lunches"],
  ["Leaflet printing", "Poster printing"],
  ["Vehicle hire", "Fuel"],
  ["Office rent and utilities"],
];
// One row for each month, one column for each category above.
const SPENDING: readonly (readonly number[])[] = [
  [180, 0, 90, 120, 210], [240, 150, 60, 140, 210], [420, 620, 180, 210, 210], [160, 0, 40, 90, 210],
  [380, 220, 140, 180, 210], [260, 480, 90, 130, 210], [340, 0, 60, 160, 210], [220, 180, 50, 110, 210],
  [310, 540, 120, 170, 210], [450, 0, 150, 200, 210], [520, 390, 210, 240, 210], [190, 0, 70, 80, 210],
];
const expenses: Entry[] = SPENDING.flatMap((row, m) =>
  row.flatMap((amount, c) =>
    amount > 0
      ? [{
          id: `x${m}-${c}`, date: iso(2026, m + 1, 4 + c * 5), flow: "Expense" as const,
          category: EXPENSE_CATEGORIES[c]!, detail: PAID_FOR[c]![m % PAID_FOR[c]!.length]!, amount,
        }]
      : [],
  ),
);

export const income = [...dues, ...donations, ...fees];
export const ledger: readonly Entry[] = [...income, ...expenses].sort((a, b) => b.date.localeCompare(a.date));
export const latestIncome = [...income].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
export const donationCount = donations.length;

const inMonth = (list: readonly Entry[], m: number) => sum(list.filter((e) => monthOf(e.date) === m), (e) => e.amount);
export type MonthRow = { month: string; index: number; dues: number; donations: number; fees: number; income: number; expenses: number };
export const months: readonly MonthRow[] = MONTHS.map((month, index) => ({
  month,
  index,
  dues: inMonth(dues, index),
  donations: inMonth(donations, index),
  fees: inMonth(fees, index),
  income: inMonth(income, index),
  expenses: inMonth(expenses, index),
}));

const total = (list: readonly Entry[]) => sum(list, (e) => e.amount);
export const totals = {
  dues: total(dues),
  duesExpected: sum(fullMembers, (m) => m.dues),
  donations: total(donations),
  fees: total(fees),
  income: total(income),
  expenses: total(expenses),
  get balance() {
    return this.income - this.expenses;
  },
  get duesOpen() {
    return this.duesExpected - this.dues;
  },
};

export const incomeBySource = [
  { label: "Donations", value: totals.donations },
  { label: "Membership dues", value: totals.dues },
  { label: "Event fees", value: totals.fees },
];
export const expensesByCategory = EXPENSE_CATEGORIES.map((label) => ({
  label: label as string,
  value: total(expenses.filter((e) => e.category === label)),
})).sort((a, b) => b.value - a.value);
