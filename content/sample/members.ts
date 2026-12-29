// Every person here is invented. Never put a real PAL member in this file.
// The names were made up for this demo. PAL should confirm none matches a real member.
import { iso, type IsoDate } from "./format";

export type MemberStatus = "Active" | "Due soon" | "Overdue" | "Pending";
export type Category = "A" | "B" | "C";
export type Member = {
  id: number;
  name: string;
  number: string;
  category: Category;
  profession: string;
  county: string;
  status: MemberStatus;
  /** Date joined, or date applied while pending */
  since: IsoDate;
  paidOn: IsoDate | null;
  renews: IsoDate | null;
  dues: number;
};

export const DUES: Record<Category, number> = { A: 100, B: 60, C: 25 };
export const MEMBER_STATUSES: readonly MemberStatus[] = ["Active", "Due soon", "Overdue", "Pending"];

const NAMES = [
  "Comfort Yarwoe", "Emmanuel Dolopei", "Hawa Sirtor", "Prince Karmbor", "Blessing Togbah", "Joseph Nyankun",
  "Princess Weedor", "Moses Kpangbai", "Tenneh Garwolo", "Faith Zayzay", "Abraham Fahnlo", "Musu Kerkulah",
  "Samuel Tweahway", "Victoria Gonkarnue", "Alfred Barclue", "Kebbeh Mulbah", "Daniel Sonpon", "Patience Juahgbe",
  "Lamin Korvah", "Ruth Nimely", "Otis Paygar", "Fatu Dukuly", "Nathaniel Gaye", "Garmai Flomo",
  "Decontee Wleh", "Stephen Kollie", "Miatta Sherif", "George Tarpeh", "Lorpu Yeanay", "Benedict Suah",
  "Janet Quiqui", "Varney Massaquoi", "Siah Tengbeh", "Trokon Pewee", "Annie Zubah", "Jerome Saydee",
  "Korto Binda", "Peter Gbarbea", "Grace Kpadeh", "Amos Teah", "Nowai Kpanan", "Francis Wiah",
  "Mariama Kanneh", "Thomas Nagbe", "Helena Barwor", "Momolu Sando", "Josephine Karnga", "Eric Geeplay",
] as const;
export const ADMIN_NAME = "Naomi Vesselee";

const COUNTIES = [
  "Montserrado", "Montserrado", "Margibi", "Montserrado", "Bong", "Nimba",
  "Montserrado", "Grand Bassa", "Lofa", "Montserrado", "Maryland", "Grand Gedeh",
];
const PROFESSIONS: Record<Category, readonly string[]> = {
  A: ["Pediatrician", "Medical doctor", "Pediatrician"],
  B: ["Nurse", "Midwife", "Physician assistant"],
  C: ["Resident doctor", "Medical student"],
};
const PENDING = new Set([45, 46, 47, 48]);
const OVERDUE = new Set([7, 15, 22, 31, 39]);
const DUE_SOON = new Set([1, 9, 14, 20, 28, 36, 43]);

export const members: readonly Member[] = NAMES.map((name, k) => {
  const id = k + 1;
  const category = "AABACABACB"[k % 10] as Category;
  const status: MemberStatus = PENDING.has(id)
    ? "Pending"
    : OVERDUE.has(id)
      ? "Overdue"
      : DUE_SOON.has(id)
        ? "Due soon"
        : "Active";
  const day = 5 + ((id * 7) % 22);
  const paidMonth = status === "Due soon" ? 1 : status === "Active" ? 2 + ((id * 5) % 11) : null;
  const lapsedMonth = 9 + (id % 3);
  return {
    id,
    name,
    number: `PAL-S${String(id).padStart(3, "0")}`,
    category,
    profession: PROFESSIONS[category][id % PROFESSIONS[category].length]!,
    county: COUNTIES[(id * 5) % 12]!,
    status,
    since: status === "Pending" ? iso(2026, 12, id - 38) : iso(2019 + ((id * 3) % 7), paidMonth ?? lapsedMonth, day),
    paidOn: paidMonth ? iso(2026, paidMonth, day) : null,
    renews: paidMonth ? iso(2027, paidMonth, day) : status === "Overdue" ? iso(2026, lapsedMonth, day) : null,
    dues: DUES[category],
  };
});

export const fullMembers = members.filter((m) => m.status !== "Pending");
export const countStatus = (s: MemberStatus) => members.filter((m) => m.status === s).length;
