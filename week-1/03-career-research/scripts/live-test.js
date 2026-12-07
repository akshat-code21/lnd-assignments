import { TavilySearch } from "@langchain/tavily";
import { assertConfig } from "../src/config.js";
import { createApp } from "../src/app.js";
import { createCareerAnalyzer } from "../src/agent.js";
import { runLiveTests } from "./harness.js";

assertConfig();
const path = "/career/analyze";
const hasSections = (t) => /roadmap/i.test(t) && /week\s*1/i.test(t) && /week\s*4/i.test(t) && /project/i.test(t);
const hasUrl = (t) => /https?:\/\//.test(t);

const cases = [
  {
    name: "Frontend role, React skills",
    expected: "Frontend-specific roadmap",
    path, expectStatus: 200,
    body: { targetRole: "Frontend Developer", currentSkills: ["HTML", "CSS", "JavaScript", "React"], experienceLevel: "Fresher", location: "India" },
    check: (t) => hasSections(t) && hasUrl(t) && /typescript|next\.?js|testing|accessib|performance|redux/i.test(t),
  },
  {
    name: "Backend role, Node.js skills",
    expected: "Backend-specific roadmap",
    path, expectStatus: 200,
    body: { targetRole: "Backend Developer", currentSkills: ["JavaScript", "Node.js", "Express", "MongoDB"], experienceLevel: "Fresher", location: "India" },
    check: (t) => hasSections(t) && hasUrl(t) && /sql|postgres|docker|api|cloud|aws|microservice/i.test(t),
  },
  {
    name: "AI Engineer, no AI skills",
    expected: "Beginner-friendly plan",
    path, expectStatus: 200,
    body: { targetRole: "AI Engineer", currentSkills: [], experienceLevel: "Fresher", location: "India" },
    check: (t) => hasSections(t) && hasUrl(t) && /python/i.test(t),
  },
  {
    name: "Different target location (Berlin, Germany)",
    expected: "Location-relevant research",
    path, expectStatus: 200,
    body: { targetRole: "Backend Developer", currentSkills: ["Java", "Spring Boot"], experienceLevel: "Junior (1 year)", location: "Berlin, Germany" },
    check: (t) => hasSections(t) && hasUrl(t) && /berlin|germany|german/i.test(t),
  },
  {
    name: "Search failure (Tavily called with an invalid API key)",
    expected: "Clear error or disclosure, no invented evidence",
    path, expectStatus: 200,
    body: { targetRole: "Data Analyst", currentSkills: ["Excel"], experienceLevel: "Fresher", location: "India" },
    app: "searchFailure",
    check: (t) => /could not be retrieved|failed|unavailable|unable/i.test(t) && !hasUrl(t),
  },
  {
    name: "Missing target role",
    expected: "HTTP 400",
    path, expectStatus: 400,
    body: { currentSkills: ["JavaScript"], experienceLevel: "Fresher", location: "India" },
  },
  {
    name: "currentSkills is not an array",
    expected: "HTTP 400",
    path, expectStatus: 400,
    body: { targetRole: "Backend Developer", currentSkills: "JavaScript, Node.js", experienceLevel: "Fresher", location: "India" },
  },
];

// The harness drives one app per run, so the search-failure case gets its own run.
const normal = cases.filter((c) => c.app !== "searchFailure");
const failure = cases.filter((c) => c.app === "searchFailure");

const a = await runLiveTests({
  title: "Assignment 03 — AI Career Research Assistant",
  app: createApp(),
  cases: normal,
  outDir: new URL("../test-results/", import.meta.url),
});
const b = await runLiveTests({
  title: "Assignment 03 — Search failure simulation",
  app: createApp({
    analyze: createCareerAnalyzer({ searchTool: new TavilySearch({ maxResults: 5, tavilyApiKey: "tvly-invalid-key-for-testing" }) }),
  }),
  cases: failure,
  outDir: new URL("../test-results/search-failure/", import.meta.url),
});
console.log(`\nOverall: ${a.passedCount + b.passedCount}/${a.total + b.total}`);
