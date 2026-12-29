import type { Language } from "../i18n/language";

// Only add genuine reviews that the author has agreed to publish.
// Translations are optional: without one, the original English text is shown.
type LocalisedText = { en: string } & Partial<Record<Exclude<Language, "en">, string>>;

export type StudentReview = {
  name: string;
  detail?: LocalisedText;
  review: LocalisedText;
  status: "draft" | "published";
};

export const studentReviews: StudentReview[] = [];
