import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isVisitorId, parseVisitorStats } from "@/lib/visitor-data";
import { allowVisitorRequest, readLimitedVisitorJson } from "@/lib/visitor-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };
const reply = (body: unknown, status = 200) => NextResponse.json(body, { status, headers });

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  } catch {
    return null;
  }
}

function limited() {
  return NextResponse.json({ error: "Too many requests" }, {
    status: 429, headers: { ...headers, "Retry-After": "60" },
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await readLimitedVisitorJson(request);
  } catch (error) {
    return reply({ error: "Invalid request body" }, error instanceof Error && error.message === "too_large" ? 413 : 400);
  }
  const sessionId = body && typeof body === "object" && "sessionId" in body ? body.sessionId : null;
  if (!isVisitorId(sessionId)) return reply({ error: "Invalid sessionId" }, 400);
  if (!allowVisitorRequest(request, "POST", sessionId)) return limited();
  const supabase = getSupabase();
  if (!supabase) return reply({ error: "Visitor service is not configured" }, 503);
  try {
    const { error } = await supabase.rpc("portfolio_touch_visitor", { p_session_id: sessionId });
    if (error) return reply({ error: "Visitor service failed" }, 502);
    return reply({ ok: true });
  } catch {
    return reply({ error: "Visitor service failed" }, 502);
  }
}

export async function GET(request: Request) {
  if (!allowVisitorRequest(request, "GET")) return limited();
  const supabase = getSupabase();
  if (!supabase) return reply({ error: "Visitor service is not configured" }, 503);
  try {
    const { data, error } = await supabase.rpc("portfolio_visitor_stats");
    const stats = parseVisitorStats(data);
    if (error || !stats) return reply({ error: "Visitor service failed" }, 502);
    return reply({ online_visitors: stats.online, total_visits: stats.visits });
  } catch {
    return reply({ error: "Visitor service failed" }, 502);
  }
}
