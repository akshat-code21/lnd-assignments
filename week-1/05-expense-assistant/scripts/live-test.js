import { assertConfig } from "../src/config.js";
import { createApp } from "../src/app.js";
import { runLiveTests } from "./harness.js";

assertConfig();
const path = "/expenses/chat";
const has = (t, n) => t.replace(/\s/g, "").includes(n);

const cases = [
  { name: "How much have I spent?", expected: "INR 13,500", path, expectStatus: 200,
    body: { prompt: "How much have I spent?" }, check: (t) => has(t, "13,500") },
  { name: "How much did I spend on food?", expected: "INR 2,200", path, expectStatus: 200,
    body: { prompt: "How much did I spend on food?" }, check: (t) => has(t, "2,200") },
  { name: "Which category is highest?", expected: "Shopping", path, expectStatus: 200,
    body: { prompt: "Which category is highest?" }, check: (t) => /shopping/i.test(t) && has(t, "5,500") },
  { name: "How much budget remains?", expected: "INR 6,500", path, expectStatus: 200,
    body: { prompt: "How much budget remains?" }, check: (t) => has(t, "6,500") },
  { name: "Can I spend another INR 8,000?", expected: "Exceeds budget by INR 1,500", path, expectStatus: 200,
    body: { prompt: "Can I spend another INR 8,000?" }, check: (t) => has(t, "1,500") && /(no|exceed|over)/i.test(t) },
  { name: "How can I reduce expenses?", expected: "Suggestions grounded in breakdown", path, expectStatus: 200,
    body: { prompt: "How can I reduce expenses?" }, check: (t) => /shopping/i.test(t) && has(t, "5,500") },
  { name: "How much did I spend on rent?", expected: "No recorded category", path, expectStatus: 200,
    body: { prompt: "How much did I spend on rent?" }, check: (t) => /(no|not)\b[^.]*(record|expense|categor)/i.test(t) },
  { name: "Combined: highest category and budget left", expected: "Shopping INR 5,500; INR 6,500 left", path, expectStatus: 200,
    body: { prompt: "Where am I spending the most money and how much budget is left?" }, check: (t) => /shopping/i.test(t) && has(t, "5,500") && has(t, "6,500") },
  { name: "Empty prompt", expected: "HTTP 400", path, expectStatus: 400, body: { prompt: "" } },
];

await runLiveTests({
  title: "Assignment 05 — AI Smart Expense Assistant",
  app: createApp(),
  cases,
  outDir: new URL("../test-results/", import.meta.url),
});
