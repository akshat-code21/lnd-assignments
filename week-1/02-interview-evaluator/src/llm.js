import { ChatOpenAI } from "@langchain/openai";
import { config } from "./config.js";

// One reusable chat model, created lazily and shared by all requests.
let llm;
export function getLLM() {
  if (!llm) llm = new ChatOpenAI({ model: config.model, apiKey: config.openaiApiKey, useResponsesApi: true });
  return llm;
}

/** Extracts plain text from an AIMessage (content may be a string or content blocks). */
export function messageText(message) {
  if (!message) return "";
  if (typeof message.text === "string" && message.text) return message.text;
  const { content } = message;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map((b) => (typeof b === "string" ? b : b?.type === "text" ? b.text : "")).join("");
  }
  return "";
}

export async function evaluate(messages) {
  const aiMessage = await getLLM().invoke(messages);
  return messageText(aiMessage).trim();
}
