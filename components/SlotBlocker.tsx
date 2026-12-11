"use client";
import { useActionState, useEffect, useMemo, useState } from "react";
import { addBlockedRanges } from "../app/admin/actions";
import { mergeChips, toHM } from "../lib/blocks";

type State = { error?: string; ok?: boolean; message?: string } | null;
type Range = { start: number; end: number };

/** Tap time slots to block them for this day (and optionally every same weekday until a date). */
export default function SlotBlocker({
  date,
  weekday,
  open,
  close,
  step,
  breakRange,
  blocked,
  busy,
  isOpen,
}: {
  date: string;
  weekday: string;
  open: number;
  close: number;
  step: number;
  breakRange: Range | null;
  blocked: Range[];
  busy: Range[];
  isOpen: boolean;
}) {
  const [st, action, pending] = useActionState(addBlockedRanges, null as State);
  const [picked, setPicked] = useState<number[]>([]);
  const [repeat, setRepeat] = useState(false);
  const [until, setUntil] = useState("");

  useEffect(() => {
    setPicked([]);
    setRepeat(false);
    setUntil("");
  }, [date]);
  useEffect(() => {
    if (st?.ok) setPicked([]);
  }, [st]);

  const chips = useMemo(() => {
    const out: number[] = [];
    for (let m = open; m + step <= close; m += step) out.push(m);
    return out;
  }, [open, close, step]);

  const overlaps = (r: Range, m: number) => m < r.end && m + step > r.start;
  const stateOf = (m: number): "free" | "blocked" | "booked" | "break" => {
    if (busy.some((r) => overlaps(r, m))) return "booked";
    if (blocked.some((r) => overlaps(r, m))) return "blocked";
    if (breakRange && overlaps(breakRange, m)) return "break";
    return "free";
  };

  const ranges = mergeChips(picked, step);
  const toggle = (m: number) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  const label = (m: number) => toHM(m);

  if (!isOpen) {
    return <p className="ad-sub">This day is closed, so there is nothing to block. Change the hours below to open it first.</p>;
  }

  return (
    <form action={action} className="ad-card" id="block">
      <input type="hidden" name="date" value={date} />
      <input type="hidden" name="ranges" value={JSON.stringify(ranges)} />
      {repeat && <input type="hidden" name="until" value={until} />}

      <p className="ad-sub">Tap the times you want to block. Clients will not be able to book them.</p>
      <div className="blk-grid" role="group" aria-label="Time slots">
        {chips.map((m) => {
          const s = stateOf(m);
          const on = picked.includes(m);
          return (
            <button
              key={m}
              type="button"
              disabled={s !== "free"}
              aria-pressed={on}
              title={s === "booked" ? "Already booked" : s === "blocked" ? "Already blocked" : s === "break" ? "Break" : undefined}
              className={"blk-chip " + (on ? "on " : "") + s}
              onClick={() => toggle(m)}
            >
              {label(m)}
            </button>
          );
        })}
      </div>
      <div className="blk-legend">
        <span><i className="blk-chip free" /> free</span>
        <span><i className="blk-chip on" /> selected</span>
        <span><i className="blk-chip blocked" /> blocked</span>
        <span><i className="blk-chip booked" /> booked</span>
      </div>

      <p className="blk-sum" aria-live="polite">
        {ranges.length === 0
          ? "Nothing selected yet."
          : <>Will block: <b>{ranges.map(([a, b]) => `${toHM(a)}–${toHM(b)}`).join(" · ")}</b></>}
      </p>

      <label>Reason (optional)<input name="reason" maxLength={80} placeholder="e.g. Lunch, errand, other shop" /></label>

      <label className="blk-repeat">
        <input type="checkbox" checked={repeat} onChange={(e) => setRepeat(e.target.checked)} />
        Repeat every {weekday} until…
      </label>
      {repeat && (
        <label>Repeat until<input type="date" value={until} min={date} onChange={(e) => setUntil(e.target.value)} required /></label>
      )}

      {st?.error && <p className="bk-err" role="alert">{st.error}</p>}
      {st?.ok && <p className="bk-ok" role="status">{st.message ?? "Saved."}</p>}
      <div className="ad-btns">
        <button className="ad-btn primary" disabled={pending || ranges.length === 0}>{pending ? "Blocking…" : "Block selected times"}</button>
        {picked.length > 0 && <button type="button" className="ad-btn" onClick={() => setPicked([])}>Clear</button>}
      </div>
    </form>
  );
}
