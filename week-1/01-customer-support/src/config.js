import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Assignment-level .env first, then the shared week-1/.env (dotenv never overrides).
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });
dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)), quiet: true });

export const config = {
  openaiApiKey: process.env.OPENAI_API_KEY,
  model: process.env.OPENAI_MODEL,
  port: Number(process.env.PORT) || 3001,
};

export function assertConfig() {
  const missing = [];
  if (!config.openaiApiKey) missing.push("OPENAI_API_KEY");
  if (!config.model) missing.push("OPENAI_MODEL");
  if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}. See .env.example.`);
  }
}
