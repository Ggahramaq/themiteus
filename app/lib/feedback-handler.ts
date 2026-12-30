import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { allowedOrigin, parseSubmission, type Submission } from "./feedback-submission.ts";
import { readSmallJson } from "./supabase/request-body.ts";

type Env = Record<string, string | undefined>;
type Result = { status: "saved" | "invalid" | "forbidden" | "unavailable" | "limited"; code: number };
export async function handleFeedback(request: Request, env: Env, save: (bucket: string, submission: Submission, url: string, secret: string) => Promise<unknown>): Promise<Result> {
  if (!allowedOrigin(request.headers.get("origin"), request.headers.get("host"), env)) return { status: "forbidden", code: 403 };
  if (env.FEEDBACK_ENABLED !== "1" || env.FEEDBACK_ABUSE_CONTROLS_READY !== "1") return { status: "unavailable", code: 503 };
  const url = env.NEXT_PUBLIC_SUPABASE_URL, secret = env.SUPABASE_SECRET_KEY, rateSecret = env.FEEDBACK_RATE_SECRET;
  if (!url || !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) || !secret?.startsWith("sb_secret_") || !rateSecret || !/^[A-Za-z0-9_-]{43,}$/.test(rateSecret)) return { status: "unavailable", code: 503 };
  const local = env.NODE_ENV === "development" && env.FEEDBACK_LOCAL_TEST === "1";
  const ip = local ? "127.0.0.1" : request.headers.get("x-vercel-forwarded-for")?.trim();
  if (!ip || !isIP(ip)) return { status: "unavailable", code: 503 };
  let submission;
  try { submission = parseSubmission(await readSmallJson(request, 16384)); } catch { return { status: "invalid", code: 400 }; }
  if (!submission) return { status: "invalid", code: 400 };
  const bucket = createHmac("sha256", rateSecret).update("feedback-rate-v1\0").update(ip).digest("hex");
  try {
    const result = await save(bucket, submission, url, secret);
    return result === "saved" ? { status: "saved", code: 200 } : result === "limited" ? { status: "limited", code: 429 } : { status: "unavailable", code: 503 };
  } catch { return { status: "unavailable", code: 503 }; }
}
