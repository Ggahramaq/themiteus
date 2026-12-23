import type { Language } from "./i18n/language";

// Only publish genuine testimonials and translations approved for public use.
// Use a local public/ image path for photograph, or omit it to show initials.
type LocalisedText = { en: string } & Partial<Record<Exclude<Language, "en">, string>>;

export type EducatorTestimonial = {
  name: string;
  subject: LocalisedText;
  role: LocalisedText;
  institution?: string;
  photograph?: string;
  testimonial: LocalisedText;
  status: "draft" | "published";
};

export const educatorTestimonials: EducatorTestimonial[] = [];
