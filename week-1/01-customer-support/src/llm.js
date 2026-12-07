import OpenAI from "openai";
import { config } from "./config.js";

// One reusable client, created once outside the request handler.
let client;
export function getClient() {
  if (!client) client = new OpenAI({ apiKey: config.openaiApiKey });
  return client;
}

/** Calls the OpenAI Responses API and returns only the generated text. */
export async function generateText({ instructions, input }) {
  const response = await getClient().responses.create({
    model: config.model,
    instructions,
    input,
  });
  return (response.output_text ?? "").trim();
}
