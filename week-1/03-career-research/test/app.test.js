import { test } from "node:test";
import assert from "node:assert/strict";
import { AIMessage, ToolMessage, HumanMessage } from "langchain";
import { createApp } from "../src/app.js";
import { validateCareerRequest } from "../src/validation.js";
import { collectSearchEvidence, stripUnretrievedUrls, normalizeUrl } from "../src/sources.js";
import { finalAnswerText, toolExecutions } from "../src/agent-utils.js";

const valid = { targetRole: "Backend Developer", currentSkills: ["JavaScript", "Node.js"], experienceLevel: "Fresher", location: "India" };

test("validation: required strings, skills array (empty allowed), dedupe", () => {
  assert.deepEqual(validateCareerRequest(valid).errors, []);
  assert.deepEqual(validateCareerRequest({ ...valid, currentSkills: [] }).value.currentSkills, []);
  assert.deepEqual(validateCareerRequest({ ...valid, currentSkills: ["React", " react ", "CSS"] }).value.currentSkills, ["React", "CSS"]);
  assert.ok(validateCareerRequest({ ...valid, targetRole: "" }).errors.length);
  assert.ok(validateCareerRequest({ ...valid, targetRole: undefined }).errors.length);
  assert.ok(validateCareerRequest({ ...valid, currentSkills: "JavaScript" }).errors.length);
  assert.ok(validateCareerRequest({ ...valid, currentSkills: ["ok", 5] }).errors.length);
  assert.ok(validateCareerRequest({ ...valid, location: "  " }).errors.length);
});

const trace = [
  new HumanMessage("profile"),
  new AIMessage({ content: "", tool_calls: [{ id: "c1", name: "tavily_search", args: { query: "backend jobs india" } }, { id: "c2", name: "tavily_search", args: { query: "x" } }] }),
  new ToolMessage({ tool_call_id: "c1", name: "tavily_search", content: JSON.stringify({ results: [{ url: "https://example.com/jobs/" }, { url: "https://Jobs.example.org/a?b=1#frag" }] }) }),
  new ToolMessage({ tool_call_id: "c2", name: "tavily_search", content: JSON.stringify({ error: "No search results found" }) }),
  new AIMessage("Final roadmap"),
];

test("agent-utils extracts final text and paired tool executions", () => {
  assert.equal(finalAnswerText(trace), "Final roadmap");
  const ex = toolExecutions(trace);
  assert.equal(ex.length, 2);
  assert.ok(ex.every((e) => e.executed));
  assert.equal(finalAnswerText(trace.slice(0, 2)), ""); // last AI message still wants tools
});

test("search evidence counts failures and collects normalised URLs", () => {
  const ev = collectSearchEvidence(toolExecutions(trace));
  assert.equal(ev.attempts, 2);
  assert.equal(ev.failures, 1);
  assert.ok(ev.urls.has(normalizeUrl("https://example.com/jobs")));
  assert.ok(ev.urls.has(normalizeUrl("https://jobs.example.org/a?b=1")));
});

test("unretrieved URLs are removed, retrieved ones kept", () => {
  const { urls } = collectSearchEvidence(toolExecutions(trace));
  const { text, removed } = stripUnretrievedUrls("See https://example.com/jobs. Also https://fake.dev/x, ok", urls);
  assert.deepEqual(removed, ["https://fake.dev/x"]);
  assert.match(text, /https:\/\/example\.com\/jobs\./);
  assert.match(text, /\[unverified link removed\], ok/);
});

test("route: 400 before agent, 200 with text, 502 on failure/empty", async () => {
  let calls = 0;
  const run = async (analyze, fn) => {
    const server = createApp({ analyze }).listen(0);
    await new Promise((r) => server.once("listening", r));
    try { await fn(`http://127.0.0.1:${server.address().port}/career/analyze`); } finally { server.close(); }
  };
  const post = (url, body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  await run(async () => { calls++; return "roadmap"; }, async (url) => {
    assert.equal((await post(url, { ...valid, targetRole: "" })).status, 400);
    assert.equal(calls, 0);
    const res = await post(url, valid);
    assert.deepEqual(await res.json(), { response: "roadmap" });
  });
  await run(async () => { throw new Error("x"); }, async (url) => assert.equal((await post(url, valid)).status, 502));
  await run(async () => "  ", async (url) => assert.equal((await post(url, valid)).status, 502));
});
