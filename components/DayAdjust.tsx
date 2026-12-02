"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { addBlockedTime, saveDayHours } from "../app/admin/actions";

type State = { error?: string; ok?: boolean } | null;

/** Hours for one date: weekly schedule, custom hours, or closed all day. */
export function DayHoursForm({
  date,
  initialMode,
  open,
  close,
  breakStart,
  breakEnd,
  reason,
  weeklyLabel,
}: {
  date: string;
  initialMode: "normal" | "custom" | "closed";
  open: string;
  close: string;
  breakStart: string;
  breakEnd: string;
  reason: string;
  weeklyLabel: string; // e.g. "Open 10:00–19:00" or "Closed"
}) {
  const [st, action, pending] = useActionState(saveDayHours, null as State);
  const [mode, setMode] = useState(initialMode);
  useEffect(() => setMode(initialMode), [initialMode, date]);

  return (
    <form action={action} className="ad-card">
      <input type="hidden" name="date" value={date} />
      <fieldset className="day-modes">
        <legend className="ad-sub">Hours for this day</legend>
        {(
          [
            ["normal", `Normal hours (${weeklyLabel})`],
            ["custom", "Custom hours"],
            ["closed", "Closed all day"],
          ] as const
        ).map(([v, label]) => (
          <label key={v} className="day-mode">
            <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} />
            {label}
          </label>
        ))}
      </fieldset>

      {mode === "custom" && (
        <div className="ad-form">
          <label>Open<input type="time" name="open" defaultValue={open} required /></label>
          <label>Close<input type="time" name="close" defaultValue={close} required /></label>
          <label>Break from<input type="time" name="bs" defaultValue={breakStart} /></label>
          <label>Break to<input type="time" name="be" defaultValue={breakEnd} /></label>
        </div>
      )}
      {mode !== "normal" && (
        <label>Note (optional)<input name="reason" defaultValue={reason} placeholder="e.g. Doctor appointment" maxLength={80} /></label>
      )}
      {st?.error && <p className="bk-err" role="alert">{st.error}</p>}
      {st?.ok && <p className="bk-ok" role="status">Saved. The booking page now follows this.</p>}
      <div><button className="ad-btn primary" disabled={pending}>{pending ? "Saving…" : "Save this day"}</button></div>
    </form>
  );
}

/** Block a time range on one date. */
export function BlockForm({ date }: { date: string }) {
  const [st, action, pending] = useActionState(addBlockedTime, null as State);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (st?.ok) form.current?.reset();
  }, [st]);
  return (
    <form ref={form} action={action} className="ad-card">
      <input type="hidden" name="date" value={date} />
      <div className="ad-form">
        <label>Block from<input type="time" name="start" required /></label>
        <label>Block until<input type="time" name="end" required /></label>
        <label>Reason (optional)<input name="reason" maxLength={80} placeholder="e.g. Lunch, errand" /></label>
      </div>
      {st?.error && <p className="bk-err" role="alert">{st.error}</p>}
      <div><button className="ad-btn primary" disabled={pending}>{pending ? "Adding…" : "Block this time"}</button></div>
    </form>
  );
}
