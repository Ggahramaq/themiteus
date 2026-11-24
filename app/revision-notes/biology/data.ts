import topicData from "./topics.json";
export const topics = topicData.map(topic => ({ ...topic, displayNumber: topic.chapter === null ? "—" : String(topic.chapter).padStart(2, "0") }));
export const basePath = "/revision-notes/biology";
