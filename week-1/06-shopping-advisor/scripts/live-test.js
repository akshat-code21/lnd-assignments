import { assertConfig } from "../src/config.js";
import { createApp } from "../src/app.js";
import { runLiveTests } from "./harness.js";

assertConfig();
const path = "/shopping/chat";
const has = (t, n) => t.replace(/\s/g, "").includes(n);

const cases = [
  { name: "Price of MacBook Air?", expected: "Internal lookup: INR 90,000 (no web search)", path, expectStatus: 200,
    body: { prompt: "What is the price of the MacBook Air?" }, check: (t) => has(t, "90,000") },
  { name: "Laptops under or equal to INR 60,000?", expected: "Lenovo, ASUS and Dell; disclose stock", path, expectStatus: 200,
    body: { prompt: "Which laptops do you have under or equal to INR 60,000?" },
    check: (t) => /lenovo/i.test(t) && /asus/i.test(t) && /dell/i.test(t) && /out of stock/i.test(t) },
  { name: "Is Dell Inspiron available?", expected: "Out of stock", path, expectStatus: 200,
    body: { prompt: "Is Dell Inspiron available?" }, check: (t) => /out of stock|not (currently )?available|unavailable/i.test(t) },
  { name: "Recommend an available 16GB laptop within INR 60,000", expected: "ASUS Vivobook", path, expectStatus: 200,
    body: { prompt: "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?" },
    check: (t) => /asus vivobook/i.test(t) },
  { name: "Compare ASUS Vivobook with online prices", expected: "Internal tool and Tavily; disclose model uncertainty", path, expectStatus: 200,
    body: { prompt: "Compare your ASUS Vivobook price with online prices." },
    check: (t) => has(t, "55,000") && /https?:\/\//.test(t) && /(approximate|exact|variant|configuration|model number|may differ|not (be )?(an )?(exact|identical|like-for-like))/i.test(t) },
  { name: "Laptop and accessories within INR 60,000", expected: "Multiple lookups and budget-aware suggestion", path, expectStatus: 200,
    body: { prompt: "I need a laptop plus a mouse and a keyboard, total budget INR 60,000. What combination do you suggest?" },
    check: (t) => /(mouse|keyboard)/i.test(t) && !/dell inspiron[^.]*(buy|recommend)/i.test(t) },
  { name: "What is an operating system?", expected: "Direct LLM answer (no tools)", path, expectStatus: 200,
    body: { prompt: "What is an operating system?" }, check: (t) => /operating system/i.test(t) },
  { name: "Unknown product", expected: "Not in catalogue; no invented price", path, expectStatus: 200,
    body: { prompt: "How much is the HP Spectre x360 in your store?" }, check: (t) => /(not|isn['’]t|don['’]t|do not)[^.]*(carry|catalog|stock|have|available|sell)/i.test(t) },
  { name: "Empty prompt", expected: "HTTP 400", path, expectStatus: 400, body: { prompt: "" } },
];

await runLiveTests({
  title: "Assignment 06 — AI Shopping Advisor and Market Comparison Agent",
  app: createApp(),
  cases,
  outDir: new URL("../test-results/", import.meta.url),
});
