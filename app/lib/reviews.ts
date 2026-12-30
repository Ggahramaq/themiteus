export const reviewRoles = ["student", "teacher", "parent", "other"] as const;
export const reviewExams = ["igcse", "dim", "sat", "multiple", "other"] as const;
export type ReviewRole = typeof reviewRoles[number];
export type ReviewExam = typeof reviewExams[number];
export type ReviewDraft = { rating: number | null; name: string; role: ReviewRole | ""; exam: ReviewExam | ""; message: string; consent: boolean };
export type ReviewField = keyof ReviewDraft;
export type Review = { rating: number; name: string; role: ReviewRole; exam: ReviewExam; message: string };
/** Everything a visitor may see about a review. Nothing else leaves the database. */
export type PublicReview = Review & { publishedOn: string };

export const reviewLimits = { minMessage: 10, message: 2000, name: 40 } as const;

// A published review must not carry contact details or advertising links.
const contactPattern = /https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[^\s@]+/i;
// Control characters and text-direction overrides can disguise what a review says.
const unsafeText = /[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/;
const unsafeName = /[\p{Cc}\p{Cf}]/u;
const isRating = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 1 && (value as number) <= 5;

/** Counts characters as the database does, so an emoji is not counted twice. */
export const textLength = (text: string) => Array.from(text).length;

/** Shared by the form and the API so both apply the same rules. */
export function reviewErrors(value: ReviewDraft): ReviewField[] {
  const errors: ReviewField[] = [];
  const name = value.name.trim(), message = value.message.trim(), length = textLength(message);
  if (!isRating(value.rating)) errors.push("rating");
  if (textLength(name) > reviewLimits.name || unsafeName.test(name) || contactPattern.test(name)) errors.push("name");
  if (!reviewRoles.includes(value.role as ReviewRole)) errors.push("role");
  if (!reviewExams.includes(value.exam as ReviewExam)) errors.push("exam");
  if (length < reviewLimits.minMessage || length > reviewLimits.message || unsafeText.test(message) || contactPattern.test(message)) errors.push("message");
  if (value.consent !== true) errors.push("consent");
  return errors;
}

/** Accepts only the documented fields. A filled `website` field marks an automated submission. */
export function parseReview(body: unknown): Review | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const { rating, name, role, exam, message, consent, website, ...unknown } = body as Record<string, unknown>;
  if (Object.keys(unknown).length || website !== "" || typeof name !== "string" || typeof message !== "string") return null;
  const draft = { rating, name: name.trim(), role, exam, message: message.trim(), consent } as ReviewDraft;
  if (reviewErrors(draft).length) return null;
  return { rating: draft.rating as number, name: draft.name, role: draft.role as ReviewRole, exam: draft.exam as ReviewExam, message: draft.message };
}

/** Copies only public fields from database rows and drops anything malformed. */
export function toPublicReviews(rows: unknown): PublicReview[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row): PublicReview[] => {
    const { display_name: name, role, exam, rating, body, published_on: publishedOn } = (row ?? {}) as Record<string, unknown>;
    if (!isRating(rating) || !reviewRoles.includes(role as ReviewRole) || !reviewExams.includes(exam as ReviewExam) || typeof body !== "string" || !body || typeof publishedOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(publishedOn)) return [];
    return [{ rating, name: typeof name === "string" ? name : "", role: role as ReviewRole, exam: exam as ReviewExam, message: body, publishedOn }];
  });
}
