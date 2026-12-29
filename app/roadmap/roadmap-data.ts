import type { Language } from "../i18n/language";

// Move an item between groups as its status changes. Only list work that is
// really live, under way or intended.
type RoadmapItem = { href?: string } & Record<Language, { title: string; body: string }>;
export type RoadmapStatus = "live" | "progress" | "planned";

export const roadmap: Record<RoadmapStatus, RoadmapItem[]> = {
  live: [
    { href: "/revision-notes",
      en: { title: "Revision notes", body: "Syllabus-aligned notes for Cambridge IGCSE and DİM Year 9." },
      ru: { title: "Конспекты", body: "Материалы по программам Cambridge IGCSE и DİM для 9 класса." },
      az: { title: "Təkrar qeydləri", body: "Cambridge IGCSE və DİM 9-cu sinif proqramlarına uyğun qeydlər." } },
    { href: "/past-papers",
      en: { title: "Past papers and mark schemes", body: "Cambridge IGCSE papers organised by subject and year." },
      ru: { title: "Экзаменационные работы и схемы оценивания", body: "Работы Cambridge IGCSE по предметам и годам." },
      az: { title: "İmtahan sualları və qiymətləndirmə sxemləri", body: "Fənlər və illər üzrə Cambridge IGCSE imtahan sualları." } },
    { href: "/tools/questions-by-topics",
      en: { title: "Questions by Topics", body: "Practise exam questions chapter by chapter and mark your own answers." },
      ru: { title: "Вопросы по темам", body: "Решайте экзаменационные вопросы по темам и сами оценивайте ответы." },
      az: { title: "Mövzular üzrə suallar", body: "İmtahan suallarını mövzu-mövzu həll edin və cavablarınızı özünüz qiymətləndirin." } },
    { href: "/tools/sat-score-calculator",
      en: { title: "SAT Score Calculator", body: "Estimate your Digital SAT score from your results." },
      ru: { title: "Калькулятор баллов SAT", body: "Рассчитайте примерный балл Digital SAT по своим результатам." },
      az: { title: "SAT bal kalkulyatoru", body: "Nəticələrinizə əsasən təxmini Digital SAT balınızı hesablayın." } },
    { href: "/dashboard",
      en: { title: "Study dashboard", body: "Plan tasks, keep a mistake book and follow your progress." },
      ru: { title: "Панель ученика", body: "Планируйте занятия, работайте над ошибками и следите за прогрессом." },
      az: { title: "İdarə paneli", body: "Tapşırıqları planlaşdırın, səhvlər dəftəri aparın və tərəqqinizi izləyin." } },
  ],
  progress: [
    { en: { title: "Grade Predictor", body: "Estimate your potential exam grade based on your performance." },
      ru: { title: "Прогноз оценки", body: "Предполагаемая экзаменационная оценка на основе ваших результатов." },
      az: { title: "Qiymət proqnozu", body: "Nəticələrinizə əsasən mümkün imtahan qiymətiniz." } },
    { en: { title: "University Finder", body: "Explore universities and find the ones that suit you." },
      ru: { title: "Подбор университета", body: "Изучайте университеты и находите те, которые вам подходят." },
      az: { title: "Universitet axtarışı", body: "Universitetləri araşdırın və sizə uyğun olanları tapın." } },
    { en: { title: "More questions in Questions by Topics", body: "We are adding more exam questions for you to practise." },
      ru: { title: "Больше заданий в разделе «Вопросы по темам»", body: "Мы добавляем новые экзаменационные вопросы для практики." },
      az: { title: "«Mövzular üzrə suallar» bölməsində daha çox sual", body: "Məşq etməyiniz üçün yeni imtahan sualları əlavə edirik." } },
  ],
  planned: [
    { en: { title: "Reach 1,000 monthly users", body: "Our next goal is to help 1,000 students prepare every month." },
      ru: { title: "1000 пользователей в месяц", body: "Наша следующая цель — помогать в подготовке 1000 учеников каждый месяц." },
      az: { title: "Ayda 1000 istifadəçi", body: "Növbəti məqsədimiz hər ay 1000 şagirdin hazırlığına kömək etməkdir." } },
  ],
};
