import { NextResponse } from "next/server";
import { admin } from "../../../lib/supabase-admin";

export const dynamic = "force-dynamic";

/**
 * Daily keep-alive for the database (free Supabase projects pause after a week without activity).
 * Called by a Vercel Cron job. It needs no secret and exposes nothing: it only runs one tiny read,
 * and only for requests that look like the Vercel cron (or carry CRON_SECRET), so strangers can't use it to hammer the DB.
 */
export async function GET(req: Request) {
  const fromCron = (req.headers.get("user-agent") || "").startsWith("vercel-cron");
  const withSecret = !!process.env.CRON_SECRET && req.headers.get("authorization") === `Bearer ${process.env.CRON_SECRET}`;
  if (!fromCron && !withSecret) return NextResponse.json({ ok: true });

  const { error } = await admin().from("settings").select("id").limit(1);
  return NextResponse.json({ ok: !error, db: !error });
}
