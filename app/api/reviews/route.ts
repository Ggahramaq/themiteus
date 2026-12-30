import { after, NextResponse, type NextRequest } from "next/server";
import { feedbackConfig } from "../../lib/feedback";
import { reviewClient } from "../../lib/review-database";
import { handleReview, reviewNotice } from "../../lib/review-handler";

async function notifyTeam() {
  const config = feedbackConfig(process.env);
  if (!config) return;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(reviewNotice(config)),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) console.error("Review notice was not sent", response.status);
  } catch { console.error("Review notice was not sent"); }
}

export async function POST(request: NextRequest) {
  const result = await handleReview(request, process.env, async (bucket, review, database) => {
    const { data, error } = await reviewClient(database).rpc("submit_private_review", { p_bucket: bucket, p_display_name: review.name || null, p_role: review.role, p_exam: review.exam, p_rating: review.rating, p_body: review.message, p_consent: true });
    if (error) throw new Error("Reviews unavailable");
    return data;
  });
  if (result.notify) after(notifyTeam);
  return NextResponse.json({ status: result.status }, { status: result.code, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(result.code === 429 ? { "Retry-After": "600" } : {}) } });
}
