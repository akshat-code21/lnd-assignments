import { universityInformation } from "./data.js";

// Common wordings mapped to a canonical topic. Only maps names — never adds policy content.
const ALIASES = {
  exam: "examination", exams: "examination", examinations: "examination", "end-term": "examination", "end term exams": "examination",
  fee: "fees", "fee payment": "fees", tuition: "fees", "semester fee": "fees",
  "library hours": "library", "library timings": "library",
  assignment: "assignments", "late submission": "assignments", "late submissions": "assignments", homework: "assignments",
  scholarships: "scholarship", "merit scholarship": "scholarship",
  "minimum attendance": "attendance",
};

export const normalizeTopic = (topic) => String(topic).toLowerCase().trim().replace(/[\s_]+/g, " ");

export const availableTopics = () => universityInformation.map((i) => i.topic);

/** Deterministic lookup. Returns { found: true, topic, information } or { found: false, ... }. */
export function getUniversityInformation(topic, data = universityInformation) {
  const query = normalizeTopic(topic);
  const canonical = ALIASES[query] ?? query;
  const entry = data.find((i) => i.topic === canonical);
  if (entry) return { found: true, topic: entry.topic, information: entry.information };
  return {
    found: false,
    topic: query,
    message: `No university information is available for "${query}".`,
    availableTopics: data.map((i) => i.topic),
  };
}
