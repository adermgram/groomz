import { addLocationOverride, deleteBlockedTime, deleteLocationOverride } from "../app/admin/actions";
import { allLocations } from "../lib/locations";
import { getDayRules } from "../lib/slots";
import { admin } from "../lib/supabase-admin";
import { berlinMinutes, toMin, weekdayOf } from "../lib/tz";
import type { BookingRow } from "./BookingCard";
import { BlockForm, DayHoursForm } from "./DayAdjust";
import SlotBlocker from "./SlotBlocker";
import SubmitButton from "./SubmitButton";

const hm = (m: number | null) => (m == null ? "" : `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
const long = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "Adjust this day": custom hours / closed / blocked times / location, for one date. */
export default async function DayPanel({ date, bookings }: { date: string; bookings: BookingRow[] }) {
  const db = admin();
  const [rules, locs, { data: wh }, { data: lo }, { data: st }] = await Promise.all([
    getDayRules(date),
    allLocations(),
    db.from("working_hours").select("*").eq("weekday", weekdayOf(date)).maybeSingle(),
    db.from("location_overrides").select("location_id").eq("date", date).maybeSingle(),
    db.from("settings").select("slot_interval_min").eq("id", 1).maybeSingle(),
  ]);
  if (!rules) return null;

  // Tap-to-block grid: at least 30-minute tiles (finer ranges can be typed in "Custom range").
  const chipStep = Math.max(30, st?.slot_interval_min ?? 30);
  const busy = bookings
    .filter((b) => b.status === "confirmed")
    .map((b) => ({ start: berlinMinutes(new Date(b.starts_at)), end: berlinMinutes(new Date(b.ends_at)) || 24 * 60 }));
  const weekday = new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });

  const weeklyLabel = wh?.is_open ? `open ${hm(toMin(wh.open_time))}–${hm(toMin(wh.close_time))}` : "closed";
  const mode = rules.closedByOverride ? "closed" : rules.custom && rules.isOpen ? "custom" : "normal";

  // Confirmed bookings that the current rules would no longer allow (the client still expects them!).
  const conflicts = bookings.filter((b) => {
    if (b.status !== "confirmed") return false;
    if (!rules.isOpen) return true;
    const s = berlinMinutes(new Date(b.starts_at));
    const e = berlinMinutes(new Date(b.ends_at)) || 24 * 60;
    if (s < rules.open || e > rules.close) return true;
    if (rules.breakStart != null && rules.breakEnd != null && s < rules.breakEnd && e > rules.breakStart) return true;
    return rules.blocked.some((x) => s < x.end && e > x.start);
  });

  const current = locs.find((l) => l.id === (lo?.location_id ?? wh?.location_id));

  return (
    <section id="adjust" className="day-panel">
      <h2 className="ad-h">Adjust this day · {long(date)}</h2>

      <p className="cal-summary">
        {rules.timeOff ? (
          <span className="ad-pill">Time off</span>
        ) : rules.closedByOverride ? (
          <span className="ad-pill">Closed (this day only)</span>
        ) : rules.custom ? (
          <span className="ad-pill confirmed">Custom hours</span>
        ) : (
          <span className="ad-pill">Normal hours</span>
        )}{" "}
        <span className="ad-sub">
          {rules.isOpen ? `Clients can book ${hm(rules.open)}–${hm(rules.close)}` : "Clients cannot book this day"}
          {rules.isOpen && rules.breakStart != null && ` · break ${hm(rules.breakStart)}–${hm(rules.breakEnd)}`}
          {rules.blocked.length > 0 && ` · ${rules.blocked.length} blocked`}
        </span>
      </p>

      {rules.timeOff && (
        <p className="bk-ok">This date is inside a time-off range, so it is closed. Remove the time off in Hours → Time off to open it.</p>
      )}

      {conflicts.length > 0 && (
        <div className="day-warn" role="alert">
          <b>{conflicts.length} confirmed booking{conflicts.length === 1 ? "" : "s"} no longer fit{conflicts.length === 1 ? "s" : ""} these hours:</b>
          <ul>
            {conflicts.map((b) => (
              <li key={b.id}>
                {new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" }).format(new Date(b.starts_at))}{" "}
                {b.client_name}
                {b.client_phone && <> · <a href={`tel:${b.client_phone}`}>{b.client_phone}</a></>}
              </li>
            ))}
          </ul>
          <span className="ad-sub">They are NOT cancelled automatically. Contact them, then cancel or move the booking.</span>
        </div>
      )}

      <h3 className="ad-h" id="blocktimes">Block time slots</h3>
      <SlotBlocker
        date={date}
        weekday={weekday}
        open={rules.open}
        close={rules.close}
        step={chipStep}
        breakRange={rules.breakStart != null && rules.breakEnd != null ? { start: rules.breakStart, end: rules.breakEnd } : null}
        blocked={rules.blocked.map((b) => ({ start: b.start, end: b.end }))}
        busy={busy}
        isOpen={rules.isOpen}
      />

      <h3 className="ad-h">Blocked on this day</h3>
      {rules.blocked.length === 0 && <p className="ad-sub">Nothing blocked yet.</p>}
      {rules.blocked.map((b) => (
        <div className="ad-card ad-row" key={b.id}>
          <span>
            <b>{hm(b.start)}–{hm(b.end)}</b>
            {b.reason && <span className="ad-sub"> · {b.reason}</span>}
          </span>
          <form action={deleteBlockedTime}>
            <input type="hidden" name="id" value={b.id} />
            <button className="ad-btn">Unblock</button>
          </form>
        </div>
      ))}
      <details className="blk-custom">
        <summary>Need exact minutes? Block a custom range</summary>
        <BlockForm date={date} />
      </details>

      <DayHoursForm
        date={date}
        initialMode={mode}
        open={hm(rules.open)}
        close={hm(rules.close)}
        breakStart={hm(rules.breakStart)}
        breakEnd={hm(rules.breakEnd)}
        reason={rules.reason ?? ""}
        weeklyLabel={weeklyLabel}
      />

      {locs.length > 1 && (
        <>
          <h3 className="ad-h">Location for this day</h3>
          <form action={addLocationOverride} className="ad-card">
            <input type="hidden" name="date" value={date} />
            <div className="ad-form">
              <label>Location{lo ? " (changed for this day)" : ""}
                <select name="location_id" defaultValue={current?.id}>
                  {locs.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              </label>
            </div>
            <div className="ad-btns">
              <SubmitButton>Use this location</SubmitButton>
            </div>
          </form>
          {lo && (
            <form action={deleteLocationOverride}>
              <input type="hidden" name="date" value={date} />
              <button className="ad-btn">Back to the usual location</button>
            </form>
          )}
        </>
      )}
    </section>
  );
}
