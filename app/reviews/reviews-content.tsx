"use client";

import Link from "next/link";
import { Quote } from "lucide-react";
import { Suspense } from "react";
import FeedbackForm from "../feedback/feedback-form";
import { educatorTestimonials } from "../educator-testimonials-data";
import { useLanguage } from "../i18n/language";
import { studentReviews } from "./reviews-data";

const copy = {
  en: { eyebrow: "Community", title: "Reviews", intro: "Honest words from the students and teachers who use Themiteus Prep.", emptyTitle: "No reviews published yet", emptyBody: "We only publish real reviews, with the author's permission. If Themiteus Prep has helped you, yours could be the first.", inviteTitle: "Used Themiteus Prep?", inviteBody: "Tell us what helped and what didn't. We only publish a review with your permission.", action: "Write a review" },
  ru: { eyebrow: "Сообщество", title: "Отзывы", intro: "Честные мнения учеников и учителей, которые пользуются Themiteus Prep.", emptyTitle: "Опубликованных отзывов пока нет", emptyBody: "Мы публикуем только настоящие отзывы и только с согласия автора. Если Themiteus Prep вам помог, ваш отзыв может стать первым.", inviteTitle: "Пользовались Themiteus Prep?", inviteBody: "Расскажите, что помогло, а что нет. Мы публикуем отзывы только с вашего согласия.", action: "Написать отзыв" },
  az: { eyebrow: "İcma", title: "Rəylər", intro: "Themiteus Prep-dən istifadə edən şagirdlərin və müəllimlərin səmimi fikirləri.", emptyTitle: "Hələ dərc olunmuş rəy yoxdur", emptyBody: "Yalnız həqiqi rəyləri və yalnız müəllifin razılığı ilə dərc edirik. Themiteus Prep sizə kömək edibsə, ilk rəy sizinki ola bilər.", inviteTitle: "Themiteus Prep-dən istifadə etmisiniz?", inviteBody: "Nəyin kömək etdiyini, nəyin etmədiyini yazın. Rəyi yalnız sizin razılığınızla dərc edirik.", action: "Rəy yazın" },
} as const;

export default function ReviewsContent({ reviewAvailable }: { reviewAvailable: boolean }) {
  const { language } = useLanguage();
  const t = copy[language];
  const reviews = [
    ...studentReviews.filter((entry) => entry.status === "published" && entry.name.trim() && entry.review.en.trim())
      .map((entry) => ({ name: entry.name, detail: entry.detail?.[language] || entry.detail?.en || "", text: entry.review[language] || entry.review.en })),
    ...educatorTestimonials.filter((entry) => entry.status === "published" && entry.name.trim() && entry.testimonial.en.trim())
      .map((entry) => ({ name: entry.name, detail: [entry.subject[language] || entry.subject.en, entry.role[language] || entry.role.en, entry.institution].filter(Boolean).join(" · "), text: entry.testimonial[language] || entry.testimonial.en })),
  ];

  return <main id="main" className="community-page shell">
    <header className="community-hero"><p className="community-eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    {reviews.length > 0 && <div className="educator-testimonials-grid">
      {reviews.map((review, index) => <article className="educator-testimonial-card" key={`${review.name}-${index}`}>
        <Quote className="educator-testimonial-quote-icon" size={22} aria-hidden="true" />
        <blockquote>{review.text}</blockquote>
        <div className="educator-testimonial-person"><div><p className="educator-testimonial-name">{review.name}</p>{review.detail && <p className="educator-testimonial-role">{review.detail}</p>}</div></div>
      </article>)}
    </div>}
    <section className="community-section community-card reviews-empty">
      <h2>{reviews.length ? t.inviteTitle : t.emptyTitle}</h2>
      <p>{reviews.length ? t.inviteBody : t.emptyBody}</p>
      <Link className="community-button" href="#write-review">{t.action}</Link>
    </section>
    <section id="write-review">{reviewAvailable ? <Suspense fallback={null}><FeedbackForm reviewOnly /></Suspense> : <p>{language === "ru" ? "Форма отзывов временно недоступна." : language === "az" ? "Rəy forması müvəqqəti əlçatan deyil." : "The review form is temporarily unavailable."}</p>}</section>
  </main>;
}
