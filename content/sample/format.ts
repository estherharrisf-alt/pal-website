export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

/** Dates are kept as plain "2026-12-30" text, so they sort correctly and never shift with time zones. */
export type IsoDate = string;

export const iso = (y: number, m: number, d: number): IsoDate =>
  `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const parts = (d: IsoDate) => d.split("-").map(Number) as [number, number, number];

export const longDate = (d: IsoDate) => {
  const [y, m, day] = parts(d);
  return `${MONTHS[m - 1]}\u00a0${day},\u00a0${y}`;
};
export const shortDate = (d: IsoDate) => {
  const [y, m, day] = parts(d);
  return `${MONTHS[m - 1]!.slice(0, 3)}\u00a0${day},\u00a0${y}`;
};
export const monthOf = (d: IsoDate) => parts(d)[1] - 1;
export const dayOf = (d: IsoDate) => parts(d)[2];
export const yearOf = (d: IsoDate) => parts(d)[0];
export const weekday = (d: IsoDate) => {
  const [y, m, day] = parts(d);
  return DAYS[new Date(Date.UTC(y, m - 1, day)).getUTCDay()]!;
};
export const daysBetween = (a: IsoDate, b: IsoDate) => {
  const t = (d: IsoDate) => {
    const [y, m, day] = parts(d);
    return Date.UTC(y, m - 1, day);
  };
  return Math.round((t(b) - t(a)) / 86_400_000);
};

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const percent = (a: number, b: number) => (b === 0 ? 0 : Math.round((a / b) * 100));
export const sum = <T,>(list: readonly T[], pick: (x: T) => number) => list.reduce((t, x) => t + pick(x), 0);
export const two = (n: number) => String(n).padStart(2, "0");

/** The demo is frozen on this day, so it reads the same whenever PAL opens it. */
export const TODAY: IsoDate = "2026-12-30";
