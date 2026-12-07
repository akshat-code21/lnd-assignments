import express from "express";
import { validateEvaluationRequest } from "./validation.js";
import { buildMessages } from "./prompt.js";
import { evaluate as defaultEvaluate } from "./llm.js";

export function createApp({ evaluate = defaultEvaluate } = {}) {
  const app = express();
  app.use(express.json({ limit: "50kb" }));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.post("/interview/evaluate", async (req, res) => {
    const { errors, value } = validateEvaluationRequest(req.body);
    if (errors.length) return res.status(400).json({ error: "Invalid request", details: errors });

    try {
      const raw = await evaluate(buildMessages(value));
      const text = typeof raw === "string" ? raw.trim() : "";
      if (!text) return res.status(502).json({ error: "The AI service returned an empty evaluation. Please try again." });
      return res.status(200).json({ response: text });
    } catch (err) {
      console.error("[interview/evaluate] upstream error:", err?.status ?? "", err?.message);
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
