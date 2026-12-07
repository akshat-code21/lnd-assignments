import express from "express";
import { createExpenseAssistant } from "./agent.js";

const MAX_PROMPT_LENGTH = 2000;

export function validatePromptRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { errors: ["Request body must be a JSON object."] };
  const { prompt } = body;
  if (typeof prompt !== "string" || prompt.trim() === "") return { errors: ["prompt must be a non-empty string."] };
  if (prompt.trim().length > MAX_PROMPT_LENGTH) return { errors: [`prompt must be at most ${MAX_PROMPT_LENGTH} characters.`] };
  return { errors: [], value: { prompt: prompt.trim() } };
}

export function createApp({ ask = createExpenseAssistant() } = {}) {
  const app = express();
  app.use(express.json({ limit: "20kb" }));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.post("/expenses/chat", async (req, res) => {
    const { errors, value } = validatePromptRequest(req.body);
    if (errors.length) return res.status(400).json({ error: "Invalid request", details: errors });

    try {
      const raw = await ask(value.prompt);
      const text = typeof raw === "string" ? raw.trim() : "";
      if (!text) return res.status(502).json({ error: "The AI agent returned an empty answer. Please try again." });
      return res.status(200).json({ response: text });
    } catch (err) {
      console.error("[/expenses/chat] upstream error:", err?.status ?? "", err?.message);
      return res.status(502).json({ error: "The AI service is currently unavailable. Please try again later." });
    }
  });

  app.use((err, _req, res, _next) => {
    if (err?.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Invalid request", details: ["Body must be valid JSON."] });
    }
    if (err?.type === "entity.too.large") return res.status(413).json({ error: "Request body too large." });
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
