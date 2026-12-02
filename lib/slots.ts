import { getLocationForDate, type Location } from "./locations";
import { admin } from "./supabase-admin";
import { addDays, berlinDateStr, berlinToUtc, toMin, weekdayOf } from "./tz";

export type Slot = { time: string; iso: string };

export type Blocked = { id: string; start: number; end: number; reason: string | null };

/** The rules that apply to one date after weekly hours, one-off changes and blocked times are combined. */
export type DayRules = {
  isOpen: boolean; // can clients book at all?
  open: number; // minutes since midnight
  close: number;
  breakStart: number | null;
  breakEnd: number | null;
  blocked: Blocked[];
  custom: boolean; // a one-off override exists for this date
  closedByOverride: boolean;
  timeOff: boolean; // inside a holiday / time-off range
  weeklyOpen: boolean; // what the weekly schedule says
  reason: string | null; // note on the override
};

/**
 * Effective hours for a date: the weekly schedule, replaced by a one-off day override if there is one,
 * minus time off, plus any blocked time ranges. Tables added later degrade gracefully (missing = none).
 */
export async function getDayRules(date: string): Promise<DayRules | null> {
  const db = admin();
  const [{ data: wh }, { data: ov }, { data: blocks }, { data: off }] = await Promise.all([
    db.from("working_hours").select("*").eq("weekday", weekdayOf(date)).maybeSingle(),
    db.from("day_overrides").select("*").eq("date", date).maybeSingle(),
    db.from("blocked_times").select("*").eq("date", date).order("start_time"),
    db.from("time_off").select("id").lte("start_date", date).gte("end_date", date),
  ]);
  if (!wh) return null;
  const timeOff = !!off?.length;
  const base = ov && ov.is_open ? ov : ov ? null : wh; // an override with is_open=false closes the day
  const isOpen = !timeOff && (ov ? !!ov.is_open : !!wh.is_open);
  return {
    isOpen,
    open: toMin(base?.open_time ?? wh.open_time) ?? 600,
    close: toMin(base?.close_time ?? wh.close_time) ?? 1140,
    breakStart: base ? toMin(base.break_start) : null,
    breakEnd: base ? toMin(base.break_end) : null,
    blocked: (blocks ?? []).map((b) => ({ id: b.id, start: toMin(b.start_time)!, end: toMin(b.end_time)!, reason: b.reason })),
    custom: !!ov,
    closedByOverride: !!ov && !ov.is_open,
    timeOff,
    weeklyOpen: !!wh.is_open,
    reason: ov?.reason ?? null,
  };
}

/**
 * Free start times (Berlin local "HH:MM") for a service on a date, plus the location
 * that day belongs to. If `onlyLocationSlug` is set and the day is at another location,
 * no slots are returned.
 */
export async function getSlots(
  serviceId: string,
  date: string,
  ignoreBookingId?: string,
  onlyLocationSlug?: string,
): Promise<{ slots: Slot[]; location: Location | null }> {
  const db = admin();
  const [{ data: svc }, { data: s }, rules, location] = await Promise.all([
    db.from("services").select("duration_min").eq("id", serviceId).eq("active", true).maybeSingle(),
    db.from("settings").select("*").eq("id", 1).single(),
    getDayRules(date),
    getLocationForDate(date),
  ]);
  const none = { slots: [] as Slot[], location };
  if (!svc || !s || !rules || !rules.isOpen) return none;
  if (onlyLocationSlug && location?.slug !== onlyLocationSlug) return none;

  const now = new Date();
  const earliest = new Date(now.getTime() + s.min_notice_hours * 3600_000);
  if (date > addDays(berlinDateStr(now), s.max_days_ahead)) return none;

  const { open, close, breakStart: bs, breakEnd: be, blocked } = rules;
  const dayStart = berlinToUtc(date, 0);
  const dayEnd = berlinToUtc(addDays(date, 1), 0);

  let q = db
    .from("bookings")
    .select("id,starts_at,ends_at")
    .eq("status", "confirmed")
    .lt("starts_at", dayEnd.toISOString())
    .gt("ends_at", dayStart.toISOString());
  if (ignoreBookingId) q = q.neq("id", ignoreBookingId);
  const { data: booked } = await q;
  const busy = (booked ?? []).map((b) => [new Date(b.starts_at).getTime(), new Date(b.ends_at).getTime()]);

  const out: Slot[] = [];
  for (let m = open; m + svc.duration_min <= close; m += s.slot_interval_min) {
    const end = m + svc.duration_min;
    if (bs != null && be != null && m < be && end > bs) continue; // overlaps the break
    if (blocked.some((b) => m < b.end && end > b.start)) continue; // overlaps a blocked range
    const start = berlinToUtc(date, m);
    const stop = berlinToUtc(date, end);
    if (start < earliest) continue;
    if (busy.some(([a, b]) => start.getTime() < b && stop.getTime() > a)) continue;
    out.push({
      time: `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`,
      iso: start.toISOString(),
    });
  }
  return { slots: out, location };
}
