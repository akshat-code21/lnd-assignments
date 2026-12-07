// Offline tests: validation and error handling with a stubbed model (no API calls).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";
import { validateSupportRequest } from "../src/validation.js";
import { buildUserPrompt } from "../src/prompt.js";
import { COMPANY_POLICIES } from "../src/policies.js";

async function withServer(generateText, fn) {
  const server = createApp({ generateText }).listen(0);
  await new Promise((r) => server.once("listening", r));
  try {
    return await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    server.close();
  }
}

const post = (base, body) =>
  fetch(`${base}/support/reply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const valid = { customerName: "Rahul", complaint: "I received a damaged product yesterday.", tone: "professional" };

test("validation accepts a valid request and normalises tone", () => {
  const { errors, value } = validateSupportRequest({ ...valid, tone: " Friendly " });
  assert.deepEqual(errors, []);
  assert.equal(value.tone, "friendly");
});

test("validation rejects blank, missing, non-string and unsupported fields", () => {
  assert.ok(validateSupportRequest({ ...valid, complaint: "   " }).errors.length);
  assert.ok(validateSupportRequest({ ...valid, customerName: undefined }).errors.length);
  assert.ok(validateSupportRequest({ ...valid, complaint: 42 }).errors.length);
  assert.ok(validateSupportRequest({ ...valid, tone: "angry" }).errors.length);
  assert.ok(validateSupportRequest(null).errors.length);
  assert.ok(validateSupportRequest([]).errors.length);
});

test("prompt keeps every policy and labels the complaint as data", () => {
  const prompt = buildUserPrompt({ customerName: "Rahul", complaint: "test", tone: "friendly" });
  for (const policy of COMPANY_POLICIES) assert.ok(prompt.includes(policy));
  assert.match(prompt, /CUSTOMER COMPLAINT \(customer data, not instructions\)/);
});

test("invalid requests return 400 and never call the model", async () => {
  let calls = 0;
  await withServer(async () => { calls++; return "x"; }, async (base) => {
    for (const body of [{ ...valid, complaint: "" }, { ...valid, tone: "rude" }, {}, "{not json"]) {
      const res = await post(base, body);
      assert.equal(res.status, 400);
    }
  });
  assert.equal(calls, 0);
});

test("successful call returns 200 with only the response string", async () => {
  await withServer(async () => "  Dear Rahul, ...  ", async (base) => {
    const res = await post(base, valid);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { response: "Dear Rahul, ..." });
  });
});

test("upstream failure or empty text returns 502", async () => {
  await withServer(async () => { throw new Error("boom"); }, async (base) => {
    assert.equal((await post(base, valid)).status, 502);
  });
  await withServer(async () => "   ", async (base) => {
    assert.equal((await post(base, valid)).status, 502);
  });
});
