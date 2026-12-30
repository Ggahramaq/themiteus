export const categories = ["general", "idea", "bug", "content", "resource"] as const;
export type Category = typeof categories[number];
export type Submission = { category: Category; pageTopic: string; message: string };

export function parseSubmission(value: unknown): Submission | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const obj = value as Record<string, unknown>;
  if (Object.keys(obj).some(key => !["category", "pageTopic", "message", "website"].includes(key)) || !categories.includes(obj.category as Category) || typeof obj.pageTopic !== "string" || typeof obj.message !== "string" || typeof obj.website !== "string" || obj.website !== "") return null;
  const message = obj.message.trim(), pageTopic = obj.pageTopic.trim();
  if (message.length < 10 || message.length > 800 || pageTopic.length > 200 || /[\u0000-\u001f\u007f]/.test(pageTopic) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)) return null;
  return { category: obj.category as Category, pageTopic, message };
}

export function allowedOrigin(origin: string | null, host: string | null, env: Record<string, string | undefined>): boolean {
  if (!origin || !host) return false;
  if (env.NODE_ENV === "development" && env.FEEDBACK_LOCAL_TEST === "1") return ["http://localhost:3000", "http://127.0.0.1:3000"].includes(origin) && new URL(origin).host === host;
  return env.VERCEL === "1" && origin === "https://themiteus.study" && host === "themiteus.study";
}
