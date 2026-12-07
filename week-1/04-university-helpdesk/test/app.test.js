import { test } from "node:test";
import assert from "node:assert/strict";
import { getUniversityInformation } from "../src/lookup.js";
import { universityInfoTool } from "../src/tools.js";
import { createApp, validatePromptRequest } from "../src/app.js";

test("lookup normalises case, spaces and common aliases", () => {
  assert.equal(getUniversityInformation("  Library ").information, "The library is open from 8 AM to 10 PM.");
  assert.equal(getUniversityInformation("EXAMS").topic, "examination");
  assert.equal(getUniversityInformation("fee").topic, "fees");
  assert.equal(getUniversityInformation("late   submission").topic, "assignments");
});

test("unknown topic returns a not-found result, not an invented policy", () => {
  const r = getUniversityInformation("hostel wifi password");
  assert.equal(r.found, false);
  assert.equal(r.information, undefined);
  assert.ok(r.availableTopics.includes("library"));
});

test("lookup reflects changed data without retraining", () => {
  const data = [{ topic: "library", information: "Open 24 hours." }];
  assert.equal(getUniversityInformation("library", data).information, "Open 24 hours.");
});

test("tool.invoke works with valid input and rejects invalid input via Zod", async () => {
  const out = JSON.parse(await universityInfoTool.invoke({ topic: "fees" }));
  assert.deepEqual(out, { found: true, topic: "fees", information: "The semester fee payment deadline is December 5." });
  assert.equal(JSON.parse(await universityInfoTool.invoke({ topic: "parking" })).found, false);
  await assert.rejects(() => universityInfoTool.invoke({ topic: 42 }));
  await assert.rejects(() => universityInfoTool.invoke({}));
  assert.equal(universityInfoTool.name, "get_university_information");
});

test("prompt validation and route behaviour", async () => {
  assert.ok(validatePromptRequest({ prompt: "  " }).errors.length);
  assert.ok(validatePromptRequest({ prompt: 3 }).errors.length);
  assert.ok(validatePromptRequest(null).errors.length);
  let calls = 0;
  const run = async (ask, fn) => {
    const server = createApp({ ask }).listen(0);
    await new Promise((r) => server.once("listening", r));
    try { await fn(`http://127.0.0.1:${server.address().port}/helpdesk/chat`); } finally { server.close(); }
  };
  const post = (url, body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  await run(async () => { calls++; return "ok"; }, async (url) => {
    assert.equal((await post(url, { prompt: "" })).status, 400);
    assert.equal(calls, 0);
    assert.deepEqual(await (await post(url, { prompt: "hi" })).json(), { response: "ok" });
  });
  await run(async () => { throw new Error("x"); }, async (url) => assert.equal((await post(url, { prompt: "hi" })).status, 502));
});
