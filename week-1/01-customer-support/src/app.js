import express from "express";
import { validateSupportRequest } from "./validation.js";
import { SYSTEM_INSTRUCTIONS, buildUserPrompt } from "./prompt.js";
import { generateText as defaultGenerate } from "./llm.js";

/** Builds the Express app. `generateText` is injectable so validation can be tested offline. */
export function createApp({ generateText = defaultGenerate } = {}) {
  const app = express();
  app.use(express.json({ limit: "20kb" }));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.post("/support/reply", async (req, res) => {
    const { errors, value } = validateSupportRequest(req.body);
    if (errors.length) return res.status(400).json({ error: "Invalid request", details: errors });

    try {
      const raw = await generateText({ instructions: SYSTEM_INSTRUCTIONS, input: buildUserPrompt(value) });
      const text = typeof raw === "string" ? raw.trim() : "";
      if (!text) return res.status(502).json({ error: "The AI service returned an empty reply. Please try again." });
      return res.status(200).json({ response: text });
    } catch (err) {
      console.error("[support/reply] upstream error:", err?.status ?? "", err?.message);
      return res.status(502).json({ error: "The AI service is currently unavailable. Please try again later." });
    }
  });

  // Malformed JSON and other body-parser errors → 400.
  app.use((err, _req, res, _next) => {
    if (err?.type === "entity.parse.failed" || err instanceof SyntaxError) {
      return res.status(400).json({ error: "Invalid request", details: ["Body must be valid JSON."] });
    }
    if (err?.type === "entity.too.large") return res.status(413).json({ error: "Request body too large." });
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
