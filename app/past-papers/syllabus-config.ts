export const syllabusSubjects = {
  physics: { codes: ["0625", "0972"], nameKey: "physics", standardKey: "standard", nineOneKey: "nineOne", fallbackName: "Physics", nineOneSuffix: "9-1" },
  economics: { codes: ["0455", "0987"], nameKey: "economics", standardKey: "economicsStandard", nineOneKey: "economicsNineOne", fallbackName: "Economics", nineOneSuffix: "9-1" },
  "computer-science": { codes: ["0478", "0984"], nameKey: "computerScience", standardKey: "computerScienceStandard", nineOneKey: "computerScienceNineOne", fallbackName: "Computer Science", nineOneSuffix: "9–1" },
  biology: { codes: ["0610", "0970"], nameKey: "biology", standardKey: "biologyStandard", nineOneKey: "biologyNineOne", fallbackName: "Biology", nineOneSuffix: "9–1" },
} as const;

export type SyllabusSubject = keyof typeof syllabusSubjects;

export function isSyllabusSubject(slug: string): slug is SyllabusSubject {
  return Object.prototype.hasOwnProperty.call(syllabusSubjects, slug);
}

export function syllabusLabels(subject: SyllabusSubject, translations: Record<string, string | undefined>, translate: (text: string) => string) {
  const config = syllabusSubjects[subject];
  const name = translations[config.nameKey] || translate(config.fallbackName);
  const standard = translations[config.standardKey] || `Cambridge IGCSE ${name}`;
  const nineOne = translations[config.nineOneKey] || `Cambridge IGCSE ${name} (${config.nineOneSuffix})`;
  return { name, standard, nineOne };
}
