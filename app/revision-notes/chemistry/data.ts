import topicData from "./topics.json";
export const topics = topicData.map(topic => ({ ...topic, displayNumber: String(topic.number).padStart(2, "0") }));
export const basePath = "/revision-notes/chemistry";
