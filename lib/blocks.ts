import { addDays } from "./tz";

/** Merge tapped slot starts (minutes) into continuous [start, end) ranges. */
export function mergeChips(starts: number[], step: number): [number, number][] {
  const sorted = [...new Set(starts)].sort((a, b) => a - b);
  const out: [number, number][] = [];
  for (const c of sorted) {
    const last = out[out.length - 1];
    if (last && last[1] === c) last[1] = c + step;
    else out.push([c, c + step]);
  }
  return out;
}

/** "HH:MM" from minutes since midnight (24:00 is stored as 23:59). */
export const toHM = (m: number) => {
  const v = Math.min(m, 1439);
  return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
};

/** The same weekday in the following weeks, up to and including `until` (at most `max` of them). */
export function weeklyDates(date: string, until: string, max = 52): string[] {
  const out: string[] = [];
  for (let d = addDays(date, 7); d <= until && out.length < max; d = addDays(d, 7)) out.push(d);
  return out;
}
