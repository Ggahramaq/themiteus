import notes from "./notes.en-2027.json";
export const basePath = "/revision-notes/dim/french";
export const topics = notes.map(({ slug, title, number }) => ({ slug, title, number }));
