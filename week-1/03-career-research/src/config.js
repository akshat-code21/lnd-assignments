import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Assignment-level .env first, then the shared week-1/.env (dotenv never overrides).
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });
dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)), quiet: true });

export const config = {
  openaiApiKey: process.env.OPENAI_API_KEY,
  tavilyApiKey: process.env.TAVILY_API_KEY,
  model: process.env.OPENAI_MODEL,
  port: Number(process.env.PORT) || 3003,
};

export function assertConfig() {
  const missing = ["OPENAI_API_KEY", "OPENAI_MODEL", "TAVILY_API_KEY"].filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Missing environment variables: ${missing.join(", ")}. See .env.example.`);
}
