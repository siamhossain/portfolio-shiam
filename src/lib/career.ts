const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Month index counted from year 0 (year * 12 + month), so ranges are easy to measure. */
export function parseMonth(text: string): number {
  const [mon, year] = text.trim().toLowerCase().split(/\s+/);
  const m = MONTHS.indexOf(mon.slice(0, 3));
  const y = Number(year);
  if (m < 0 || !Number.isFinite(y)) throw new Error(`Unrecognised month: "${text}"`);
  return y * 12 + m;
}

export interface Period {
  start: number;
  /** Inclusive end month. */
  end: number;
  months: number;
}

/** Parses ranges like "Oct 2022 - Jan 2026" (end month counted in full). */
export function parsePeriod(range: string): Period {
  const [from, to] = range.split(/\s+[-–]\s+/);
  const start = parseMonth(from);
  const end = parseMonth(to);
  return { start, end, months: end - start + 1 };
}

export function formatDuration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "0 mos";
}
