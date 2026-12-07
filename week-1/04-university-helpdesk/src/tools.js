import { tool } from "langchain";
import * as z from "zod";
import { getUniversityInformation, availableTopics } from "./lookup.js";

// JS variable name (universityInfoTool) vs. the LLM-facing tool name (get_university_information).
export const universityInfoTool = tool(
  async ({ topic }) => {
    const result = getUniversityInformation(topic);
    console.log(`[tool] get_university_information(${JSON.stringify({ topic })}) -> ${result.found ? `found "${result.topic}"` : "not found"}`);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      `Looks up the official university policy or deadline for ONE topic from the university's internal records. ` +
      `Known topics: ${availableTopics().join(", ")}. Call it once per topic the student asks about. ` +
      `Returns {found, topic, information} or {found:false, availableTopics} when nothing is recorded.`,
    schema: z.object({
      topic: z
        .string()
        .trim()
        .min(1)
        .max(60)
        .describe(`The single university topic to look up, preferably one of: ${availableTopics().join(", ")}`),
    }),
  },
);
