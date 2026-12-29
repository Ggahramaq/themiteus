import { NextResponse, type NextRequest } from "next/server";
import { feedbackConfig, feedbackEmail, parseFeedback } from "../../lib/feedback";
import { readSmallJson } from "../../lib/supabase/request-body";

function sameOrigin(request: NextRequest) {
  try { return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host"); } catch { return false; }
}

// Rate limits belong in the Vercel Firewall; see docs/security-operations.md.
export async function POST(request: NextRequest) {
  const reply = (status: string, code: number) => NextResponse.json({ status }, { status: code, headers: { "Cache-Control": "private, no-store" } });
  if (!sameOrigin(request)) return reply("forbidden", 403);
  const config = feedbackConfig(process.env);
  if (!config) return reply("unavailable", 503);
  let body: unknown;
  try { body = await readSmallJson(request, 16384); } catch { return reply("invalid", 400); }
  const feedback = parseFeedback(body);
  if (!feedback) return reply("invalid", 400);
  // Only automated form fillers complete the hidden field. Do not tell them it failed.
  if ((body as { website?: unknown }).website) return reply("sent", 200);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(feedbackEmail(feedback, config)),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    return response.ok ? reply("sent", 200) : reply("unavailable", 502);
  } catch { return reply("unavailable", 502); }
}
