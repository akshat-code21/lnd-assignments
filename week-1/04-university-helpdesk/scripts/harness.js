// Live acceptance-test harness: boots the Express app in-process on a random port,
// sends each request, captures the server's terminal output (including tool-execution
// logs) and writes a Markdown report to test-results/RESULTS.md.
import { once } from "node:events";
import { format } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

export async function runLiveTests({ title, app, cases, outDir }) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${server.address().port}`;

  const originalLog = console.log;
  const originalError = console.error;
  let captured = [];
  const capture = (...args) => {
    const line = format(...args);
    // @langchain/tavily logs the whole fetch Response on HTTP errors; keep only the status line.
    const response = line.match(/^Response \{\s*status: (\d+),\s*statusText: '([^']*)'/);
    captured.push(response ? `[@langchain/tavily] HTTP ${response[1]} ${response[2]} (raw Response object omitted)` : line);
  };
  console.log = (...args) => { capture(...args); originalLog(...args); };
  console.error = (...args) => { capture(...args); originalError(...args); };

  const results = [];
  try {
    for (const [index, testCase] of cases.entries()) {
      captured = [];
      originalLog(`\n=== [${index + 1}/${cases.length}] ${testCase.name}`);
      const started = Date.now();
      let status;
      let body;
      try {
        const res = await fetch(base + testCase.path, {
          method: testCase.method ?? "POST",
          headers: { "Content-Type": "application/json" },
          body: typeof testCase.body === "string" ? testCase.body : JSON.stringify(testCase.body),
        });
        status = res.status;
        body = await res.json().catch(() => null);
      } catch (err) {
        status = "NETWORK_ERROR";
        body = { error: err.message };
      }
      const ms = Date.now() - started;
      const statusOk = status === testCase.expectStatus;
      const text = typeof body?.response === "string" ? body.response : "";
      const checkOk = testCase.check ? Boolean(testCase.check(text, body)) : null;
      const passed = statusOk && checkOk !== false;
      originalLog(`-> HTTP ${status} in ${ms} ms - ${passed ? "PASS" : "FAIL"}`);
      originalLog(JSON.stringify(body, null, 2));
      results.push({ ...testCase, status, responseBody: body, ms, logs: captured, statusOk, checkOk, passed });
    }
  } finally {
    console.log = originalLog;
    console.error = originalError;
    server.close();
  }

  const passedCount = results.filter((r) => r.passed).length;
  const dir = fileURLToPath(outDir);
  await mkdir(dir, { recursive: true });
  await writeFile(`${join(dir, "RESULTS.md")}`, renderReport({ title, results, passedCount }));
  originalLog(`\n${passedCount}/${results.length} automated checks passed. Report: ${join(dir, "RESULTS.md")}`);
  return { passedCount, total: results.length };
}

function renderReport({ title, results, passedCount }) {
  const out = [
    `# ${title} — Live Test Results`,
    "",
    `- Run at: ${new Date().toISOString()}`,
    `- Model: \`${process.env.OPENAI_MODEL}\``,
    `- Automated checks passed: **${passedCount}/${results.length}** (HTTP status plus deterministic content checks where defined).`,
    "- AI wording varies between runs; the responses below are copied verbatim from this run.",
    "",
    "| # | Scenario | Expected | HTTP | Content check | Time |",
    "| --- | --- | --- | --- | --- | ---: |",
    ...results.map((r, i) =>
      `| ${i + 1} | ${r.name} | ${r.expected} | ${r.status} ${r.statusOk ? "✅" : "❌"} | ${r.checkOk === null ? "—" : r.checkOk ? "✅" : "❌"} | ${(r.ms / 1000).toFixed(1)}s |`),
    "",
  ];

  results.forEach((r, i) => {
    out.push(
      `## ${i + 1}. ${r.name}`,
      "",
      `**Expected:** ${r.expected}`,
      "",
      `**Request:** \`${r.method ?? "POST"} ${r.path}\``,
      "",
      "```json",
      typeof r.body === "string" ? r.body : JSON.stringify(r.body, null, 2),
      "```",
      "",
      `**Response:** HTTP ${r.status}`,
      "",
      "```json",
      JSON.stringify(r.responseBody, null, 2),
      "```",
      "",
    );
    if (r.logs.length) {
      out.push("**Server terminal log**", "", "```text", ...r.logs, "```", "");
    }
  });
  return out.join("\n");
}
