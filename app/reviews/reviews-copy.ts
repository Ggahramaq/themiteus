export const reviewsCopy = {
  en: {
    eyebrow: "THE THEMITEUS COMMUNITY", title: ["Every student has a ", "story.", ""], intro: "Honest words from the students, teachers and parents who use Themiteus Prep. Tell us how it went for you, good or bad.", write: "Write a review",
    community: "From our community", communityNote: "Our team checks reviews before publication. Critical reviews are welcome too.",
    filter: "Filter reviews by exam", all: "All exams", exams: { igcse: "Cambridge IGCSE", dim: "DİM", sat: "Digital SAT", multiple: "Multiple exams", other: "Other" }, roles: { student: "Student", teacher: "Teacher", parent: "Parent", other: "Other" },
    otherRole: "Community member", otherExam: "Other exam", anonymous: "Anonymous", rated: ["1 star out of 5", "2 stars out of 5", "3 stars out of 5", "4 stars out of 5", "5 stars out of 5"], readMore: "Read more", readLess: "Show less", more: "Show more reviews",
    emptyTitle: "The first story could be yours", emptyBody: "No reviews have been published yet. We only show real ones, so this space stays empty until someone shares theirs.", emptyAction: "Write the first review",
    noMatch: "No reviews for this exam yet.", loadFailed: "Reviews could not be loaded right now. Please try again in a few minutes.",
  },
  ru: {
    eyebrow: "СООБЩЕСТВО THEMITEUS", title: ["У каждого ученика своя ", "история.", ""], intro: "Честные отзывы учеников, учителей и родителей, которые пользуются Themiteus Prep. Расскажите о своём опыте, хорошем или плохом.", write: "Написать отзыв",
    community: "Отзывы нашего сообщества", communityNote: "Наша команда проверяет отзывы перед публикацией. Критические отзывы тоже приветствуются.",
    filter: "Фильтр отзывов по экзамену", all: "Все экзамены", exams: { igcse: "Cambridge IGCSE", dim: "ДИМ", sat: "Digital SAT", multiple: "Несколько экзаменов", other: "Другое" }, roles: { student: "Ученик", teacher: "Учитель", parent: "Родитель", other: "Другое" },
    otherRole: "Участник сообщества", otherExam: "Другой экзамен", anonymous: "Аноним", rated: ["1 звезда из 5", "2 звезды из 5", "3 звезды из 5", "4 звезды из 5", "5 звёзд из 5"], readMore: "Читать полностью", readLess: "Свернуть", more: "Показать ещё отзывы",
    emptyTitle: "Первой может стать ваша история", emptyBody: "Опубликованных отзывов пока нет. Мы показываем только настоящие отзывы, поэтому здесь будет пусто, пока кто-нибудь не поделится своим.", emptyAction: "Написать первый отзыв",
    noMatch: "Отзывов об этом экзамене пока нет.", loadFailed: "Сейчас не удалось загрузить отзывы. Попробуйте ещё раз через несколько минут.",
  },
  az: {
    eyebrow: "THEMITEUS İCMASI", title: ["Hər şagirdin bir ", "hekayəsi", " var."], intro: "Themiteus Prep-dən istifadə edən şagirdlərin, müəllimlərin və valideynlərin səmimi fikirləri. Yaxşı və ya pis, öz təcrübənizi bölüşün.", write: "Rəy yazın",
    community: "İcmamızın rəyləri", communityNote: "Komandamız rəyləri dərcdən əvvəl yoxlayır. Tənqidi rəylər də xoş qarşılanır.",
    filter: "Rəyləri imtahana görə seçin", all: "Bütün imtahanlar", exams: { igcse: "Cambridge IGCSE", dim: "DİM", sat: "Digital SAT", multiple: "Bir neçə imtahan", other: "Digər" }, roles: { student: "Şagird", teacher: "Müəllim", parent: "Valideyn", other: "Digər" },
    otherRole: "İcma üzvü", otherExam: "Digər imtahan", anonymous: "Anonim", rated: ["5 ulduzdan 1-i", "5 ulduzdan 2-si", "5 ulduzdan 3-ü", "5 ulduzdan 4-ü", "5 ulduzdan 5-i"], readMore: "Davamını oxu", readLess: "Yığ", more: "Daha çox rəy göstər",
    emptyTitle: "İlk hekayə sizinki ola bilər", emptyBody: "Hələ dərc olunmuş rəy yoxdur. Yalnız həqiqi rəyləri göstəririk, ona görə kimsə öz rəyini paylaşana qədər bura boş qalacaq.", emptyAction: "İlk rəyi yazın",
    noMatch: "Bu imtahan üzrə hələ rəy yoxdur.", loadFailed: "Rəyləri indi yükləmək mümkün olmadı. Bir neçə dəqiqə sonra yenidən cəhd edin.",
  },
} as const;

// Browsers do not all ship Azerbaijani date names, so they are listed here.
const azMonths = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];

export function reviewDate(date: string, language: "en" | "ru" | "az") {
  const [year, month, day] = date.split("-").map(Number);
  if (language === "az") return `${day} ${azMonths[month - 1]} ${year}`;
  return new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(year, month - 1, day));
}

const excerptLength = 320;
/** Long reviews start as an excerpt cut at a word, so one of them cannot stretch the whole grid. */
export function reviewExcerpt(message: string): string | null {
  const characters = Array.from(message);
  if (characters.length <= excerptLength + 40) return null;
  return `${characters.slice(0, excerptLength).join("").replace(/\s+\S*$/, "").trimEnd()}...`;
}
