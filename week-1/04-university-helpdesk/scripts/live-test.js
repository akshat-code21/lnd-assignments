import { assertConfig } from "../src/config.js";
import { createApp } from "../src/app.js";
import { runLiveTests } from "./harness.js";

assertConfig();
const path = "/helpdesk/chat";

const cases = [
  { name: "Can I enter the library at 9 PM?", expected: "Yes, within stated hours (8 AM–10 PM)", path, expectStatus: 200,
    body: { prompt: "Can I enter the library at 9 PM?" }, check: (t) => /yes/i.test(t) && /10\s*PM/i.test(t) },
  { name: "Paraphrase: library closing time", expected: "10 PM via the library topic", path, expectStatus: 200,
    body: { prompt: "What time does the library shut at night?" }, check: (t) => /10\s*PM/i.test(t) },
  { name: "When must I pay fees?", expected: "December 5", path, expectStatus: 200,
    body: { prompt: "When must I pay fees?" }, check: (t) => /December 5|5 December|Dec(ember)?\.? 5/i.test(t) },
  { name: "Is 70% attendance enough?", expected: "Below required 75%", path, expectStatus: 200,
    body: { prompt: "Is 70% attendance enough?" }, check: (t) => /75\s*%/.test(t) && /(no|not|below)/i.test(t) },
  { name: "When are exams and fees due?", expected: "Retrieve both topics", path, expectStatus: 200,
    body: { prompt: "When are exams and fees due?" }, check: (t) => /December 15|15 December/i.test(t) && /December 5|5 December/i.test(t) },
  { name: "What is the hostel Wi-Fi password?", expected: "Information unavailable", path, expectStatus: 200,
    body: { prompt: "What is the hostel Wi-Fi password?" }, check: (t) => /(not|isn['’]t|aren['’]t)\s+(available|listed|recorded|included|in|part of)|unavailable|no information|don['’]t have|do not have/i.test(t) },
  { name: "Am I guaranteed a scholarship with 9.2 CGPA?", expected: "Eligible to apply, not guaranteed", path, expectStatus: 200,
    body: { prompt: "Am I guaranteed a scholarship with 9.2 CGPA?" }, check: (t) => /eligible/i.test(t) && /(not guaranteed|no guarantee|does not guarantee|doesn['’]t guarantee|not a guarantee|no,)/i.test(t) },
  { name: "Late assignment by 2 days", expected: "10% per day penalty from records", path, expectStatus: 200,
    body: { prompt: "If I submit my assignment 2 days late, what happens?" }, check: (t) => /10\s*%/.test(t) },
  { name: "Empty prompt", expected: "HTTP 400", path, expectStatus: 400, body: { prompt: "   " } },
];

await runLiveTests({
  title: "Assignment 04 — AI University Helpdesk Agent",
  app: createApp(),
  cases,
  outDir: new URL("../test-results/", import.meta.url),
});
