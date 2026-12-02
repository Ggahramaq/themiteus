import type { Language } from "../i18n/language";

const translations = {
  en: {
    breadcrumb: "Breadcrumb", pastPapers: "Past Papers", physics: "Physics", economics: "Economics", computerScience: "Computer Science", biology: "Biology",
    description: "Select your syllabus to explore past examination papers.",
    standard: "Cambridge IGCSE Physics", nineOne: "Cambridge IGCSE Physics (9-1)", economicsStandard: "Cambridge IGCSE Economics", economicsNineOne: "Cambridge IGCSE Economics (9-1)", computerScienceStandard: "Cambridge IGCSE Computer Science", computerScienceNineOne: "Cambridge IGCSE Computer Science (9–1)",
    biologyStandard: "Cambridge IGCSE Biology", biologyNineOne: "Cambridge IGCSE Biology (9–1)",
    syllabusCode: "Syllabus code", grading: "Grading system", explore: "Explore past papers",
    change: "Change syllabus", year: "Examination year", allYears: "All years",
    session: "Examination session", allSessions: "All sessions", paper: "Paper number",
    allPapers: "All papers", variant: "Variant", allVariants: "All variants",
    reset: "Reset filters", papers: "papers", noResults: "No past papers match your filters.",
    march: "February / March", june: "May / June", november: "October / November",
    paperLabel: "Paper", questionPaper: "Question paper", attribution: "Past paper resources are provided by",
    skip: "Skip to content",
  },
  ru: {
    breadcrumb: "Навигация", pastPapers: "Экзаменационные работы", physics: "Физика", economics: "Экономика", computerScience: "Информатика", biology: "Биология",
    description: "Выберите программу, чтобы просмотреть экзаменационные работы прошлых лет.",
    standard: "Cambridge IGCSE Физика", nineOne: "Cambridge IGCSE Физика (9-1)", economicsStandard: "Cambridge IGCSE Экономика", economicsNineOne: "Cambridge IGCSE Экономика (9-1)", computerScienceStandard: "Cambridge IGCSE Информатика", computerScienceNineOne: "Cambridge IGCSE Информатика (9–1)",
    biologyStandard: "Cambridge IGCSE Биология", biologyNineOne: "Cambridge IGCSE Биология (9–1)",
    syllabusCode: "Код программы", grading: "Система оценок", explore: "Посмотреть экзаменационные работы",
    change: "Изменить программу", year: "Год экзамена", allYears: "Все годы",
    session: "Экзаменационная сессия", allSessions: "Все сессии", paper: "Номер работы",
    allPapers: "Все работы", variant: "Вариант", allVariants: "Все варианты",
    reset: "Сбросить фильтры", papers: "работ", noResults: "Работы, соответствующие фильтрам, не найдены.",
    march: "Февраль / Март", june: "Май / Июнь", november: "Октябрь / Ноябрь",
    paperLabel: "Работа", questionPaper: "Экзаменационная работа", attribution: "Экзаменационные материалы предоставлены",
    skip: "Перейти к содержимому",
  },
  az: {
    breadcrumb: "Naviqasiya", pastPapers: "Keçmiş imtahanlar", physics: "Fizika", economics: "İqtisadiyyat", computerScience: "İnformatika", biology: "Biologiya",
    description: "Keçmiş imtahan suallarına baxmaq üçün proqramınızı seçin.",
    standard: "Cambridge IGCSE Fizika", nineOne: "Cambridge IGCSE Fizika (9-1)", economicsStandard: "Cambridge IGCSE İqtisadiyyat", economicsNineOne: "Cambridge IGCSE İqtisadiyyat (9-1)", computerScienceStandard: "Cambridge IGCSE İnformatika", computerScienceNineOne: "Cambridge IGCSE İnformatika (9–1)",
    biologyStandard: "Cambridge IGCSE Biologiya", biologyNineOne: "Cambridge IGCSE Biologiya (9–1)",
    syllabusCode: "Proqram kodu", grading: "Qiymətləndirmə sistemi", explore: "Keçmiş imtahanlara baxın",
    change: "Proqramı dəyişin", year: "İmtahan ili", allYears: "Bütün illər",
    session: "İmtahan sessiyası", allSessions: "Bütün sessiyalar", paper: "İmtahan nömrəsi",
    allPapers: "Bütün imtahanlar", variant: "Variant", allVariants: "Bütün variantlar",
    reset: "Filtrləri sıfırla", papers: "imtahan", noResults: "Filtrlərə uyğun imtahan tapılmadı.",
    march: "Fevral / Mart", june: "May / İyun", november: "Oktyabr / Noyabr",
    paperLabel: "İmtahan", questionPaper: "İmtahan sualları", attribution: "İmtahan materialları təqdim olunur:",
    skip: "Məzmun bölməsinə keçin",
  },
} satisfies Record<Language, Record<string, string>>;

export function physicsText(language: Language) { return translations[language]; }
