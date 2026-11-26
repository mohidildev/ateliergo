export type DatePeriod = "all" | "7d" | "30d" | "month";

export const datePeriodLabels: Record<DatePeriod, string> = {
  all: "Barcha vaqt",
  "7d": "Oxirgi 7 kun",
  "30d": "Oxirgi 30 kun",
  month: "Shu oy",
};

const months: Record<string, number> = {
  yanvar: 0,
  fevral: 1,
  mart: 2,
  aprel: 3,
  may: 4,
  iyun: 5,
  iyul: 6,
  avgust: 7,
  sentabr: 8,
  sentyabr: 8,
  oktabr: 9,
  noyabr: 10,
  dekabr: 11,
};

export function parseFlexibleDate(raw: string): Date | null {
  const text = raw.trim().replace(/\u00a0/g, " ");
  if (!text) return null;

  const named = text.match(/^(\d{1,2})-([A-Za-z'ʻ`]+),?\s*(\d{4})$/i);
  if (named) {
    const day = Number(named[1]);
    const month = months[named[2].toLowerCase()];
    const year = Number(named[3]);
    if (month === undefined || Number.isNaN(day) || Number.isNaN(year)) return null;
    return new Date(year, month, day);
  }

  const dotted = text.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (dotted) {
    const day = Number(dotted[1]);
    const month = Number(dotted[2]) - 1;
    const year = Number(dotted[3]);
    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) return null;
    return new Date(year, month, day);
  }

  const parsed = Date.parse(text);
  if (!Number.isNaN(parsed)) return new Date(parsed);
  return null;
}

export function isInDatePeriod(
  raw: string,
  period: DatePeriod,
  now = new Date()
): boolean {
  if (period === "all") return true;
  const date = parseFlexibleDate(raw);
  if (!date) return false;

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (period === "7d") {
    start.setDate(start.getDate() - 6);
    return date >= start;
  }

  if (period === "30d") {
    start.setDate(start.getDate() - 29);
    return date >= start;
  }

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth()
  );
}
