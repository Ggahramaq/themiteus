import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { handleFeedback } from "../../lib/feedback-handler";

export async function POST(request: NextRequest) {
  const result = await handleFeedback(request, process.env, async (bucket, submission, url, secret) => {
    const client = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(10000) }) } });
    const { data, error } = await client.rpc("submit_private_feedback_v2", { p_bucket: bucket, p_category: submission.category, p_page_topic: submission.pageTopic, p_message: submission.message, p_rating: submission.rating });
    if (error) throw new Error("Feedback unavailable");
    return data;
  });
  return NextResponse.json({ status: result.status }, { status: result.code, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(result.code === 429 ? { "Retry-After": "600" } : {}) } });
}
