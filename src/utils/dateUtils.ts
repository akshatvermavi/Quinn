export const WEEK_START = 1; // 1 = Monday, 0 = Sunday

export const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
export const fmtISODate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const sameYM = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

export function addMonths(date: Date, delta: number) {
  const d = new Date(date);
  d.setDate(1);
  d.setMonth(d.getMonth() + delta);
  return d;
}

export const startOfMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const endOfMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0);

export const daysInMonth = (date: Date) => endOfMonth(date).getDate();

export const getMonthKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

export const getMonthLabel = (d: Date) =>
  d.toLocaleDateString(undefined, { month: "long", year: "numeric" });

export function getWeekdayIndex(d: Date) {
  const js = d.getDay(); // 0..6, Sun..Sat
  return (js - WEEK_START + 7) % 7;
}
