import notes from "./notes.en-2027.json";
import russianNotes from "./notes.ru.json";
import azerbaijaniNotes from "./notes.full-az.json";

export const basePath = "/revision-notes/dim/french";
export const topics = notes.map(({ slug, title, number }) => ({ slug, title, number }));
// Use the same routes in every language so changing language keeps the selected chapter.
export const russianTopics = russianNotes.map(({ number, title }) => ({ number, title, slug: topics[number - 1].slug }));
export const azerbaijaniTopics = azerbaijaniNotes.map(({ number, title }) => ({ number, title, slug: topics[number - 1].slug }));
