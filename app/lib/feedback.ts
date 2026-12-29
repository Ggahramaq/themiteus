export const feedbackTypes = ["idea", "problem", "review"] as const;
export type FeedbackType = typeof feedbackTypes[number];
export type FeedbackField = "message" | "name" | "email";
export type Feedback = { type: FeedbackType; message: string; name: string; email: string; publish: boolean };

export const feedbackLimits = { minMessage: 10, message: 2000, name: 100, email: 254 } as const;
const emailPattern = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

/** Shared by the form and the API so both apply the same rules. */
export function feedbackErrors(value: Feedback): FeedbackField[] {
  const errors: FeedbackField[] = [];
  const message = value.message.trim(), name = value.name.trim(), email = value.email.trim();
  if (message.length < feedbackLimits.minMessage || message.length > feedbackLimits.message) errors.push("message");
  if (name.length > feedbackLimits.name || /[\r\n]/.test(name) || (value.type === "review" && value.publish && !name)) errors.push("name");
  if (email && (email.length > feedbackLimits.email || !emailPattern.test(email))) errors.push("email");
  return errors;
}

export function parseFeedback(body: unknown): Feedback | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { type, message, name, email, publish } = body as Record<string, unknown>;
  if (!feedbackTypes.includes(type as FeedbackType) || typeof message !== "string" || typeof name !== "string" || typeof email !== "string" || typeof publish !== "boolean") return null;
  const value: Feedback = { type: type as FeedbackType, message: message.trim(), name: name.trim(), email: email.trim(), publish: type === "review" && publish };
  return feedbackErrors(value).length ? null : value;
}

export function feedbackConfig(env: Record<string, string | undefined>) {
  const apiKey = env.RESEND_API_KEY, from = env.RESEND_FROM_EMAIL, to = env.FEEDBACK_TO_EMAIL?.trim();
  if (!apiKey || !from || /[\r\n]/.test(from) || !to || !emailPattern.test(to)) return null;
  return { apiKey, from, to };
}

/** Plain text only, so nothing a visitor writes is interpreted as markup. */
export function feedbackEmail(value: Feedback, config: { from: string; to: string }) {
  const label = { idea: "Idea", problem: "Problem", review: "Review" }[value.type];
  const lines = [`Type: ${label}`, `Name: ${value.name || "not given"}`, `Reply to: ${value.email || "not given"}`];
  if (value.type === "review") lines.push(`May be published: ${value.publish ? "yes" : "no"}`);
  return { from: config.from, to: [config.to], subject: `Themiteus Prep feedback: ${label}`, text: `${lines.join("\n")}\n\n${value.message}\n`, ...(value.email && { reply_to: value.email }) };
}
