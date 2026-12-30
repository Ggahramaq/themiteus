import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { allowedOrigin } from "./feedback-submission.ts";
import { parseReview, type Review } from "./reviews.ts";
import { readSmallJson } from "./supabase/request-body.ts";

type Env = Record<string, string | undefined>;
export type ReviewDatabase = { url: string; secret: string };
export type ReviewResult = { status: "saved" | "invalid" | "forbidden" | "unavailable" | "limited"; code: number; notify?: boolean };

/** Published reviews are read only once REVIEWS_ENABLED is set for a valid project. */
export function reviewDatabase(env: Env): ReviewDatabase | null {
  const url = env.NEXT_PUBLIC_SUPABASE_URL, secret = env.SUPABASE_SECRET_KEY;
  if (env.REVIEWS_ENABLED !== "1" || !url || !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) || !secret?.startsWith("sb_secret_")) return null;
  return { url, secret };
}

/** New submissions have their own switch, so they can be paused while published reviews stay up. */
export function reviewSubmissions(env: Env): (ReviewDatabase & { rateSecret: string; local: boolean }) | null {
  const database = reviewDatabase(env), rateSecret = env.FEEDBACK_RATE_SECRET;
  const local = env.NODE_ENV === "development" && env.FEEDBACK_LOCAL_TEST === "1";
  if (!database || env.REVIEWS_ABUSE_CONTROLS_READY !== "1" || !rateSecret || !/^[A-Za-z0-9_-]{43,}$/.test(rateSecret) || (!local && env.VERCEL !== "1")) return null;
  return { ...database, rateSecret, local };
}

export async function handleReview(request: Request, env: Env, save: (bucket: string, review: Review, database: ReviewDatabase) => Promise<unknown>): Promise<ReviewResult> {
  if (!allowedOrigin(request.headers.get("origin"), request.headers.get("host"), env)) return { status: "forbidden", code: 403 };
  const config = reviewSubmissions(env);
  if (!config) return { status: "unavailable", code: 503 };
  const ip = config.local ? "127.0.0.1" : request.headers.get("x-vercel-forwarded-for")?.trim();
  if (!ip || !isIP(ip)) return { status: "unavailable", code: 503 };
  let review: Review | null;
  try { review = parseReview(await readSmallJson(request, 16384)); } catch { return { status: "invalid", code: 400 }; }
  if (!review) return { status: "invalid", code: 400 };
  // The label keeps review and feedback buckets unrelated although they share a secret.
  const bucket = createHmac("sha256", config.rateSecret).update("review-rate-v1\0").update(ip).digest("hex");
  try {
    const result = await save(bucket, review, { url: config.url, secret: config.secret });
    if (result === "saved" || result === "saved_notify") return { status: "saved", code: 200, notify: result === "saved_notify" };
    return result === "limited" ? { status: "limited", code: 429 } : { status: "unavailable", code: 503 };
  } catch { return { status: "unavailable", code: 503 }; }
}

/** Says only that a review is waiting. Its contents stay in the database. */
export function reviewNotice(config: { from: string; to: string }) {
  return {
    from: config.from, to: [config.to], subject: "Themiteus Prep: a review is waiting for approval",
    text: "A new review was submitted and is private until it is approved.\n\nOpen the Supabase SQL editor to read, approve or reject it. The steps are in docs/reviews-setup.md.\n\nAt most one of these emails is sent per hour, so more than one review may be waiting.\n",
  };
}
