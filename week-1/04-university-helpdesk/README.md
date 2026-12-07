# Assignment 04 — AI University Helpdesk Agent

A **LangChain agent** with one custom tool, `get_university_information`, that answers student questions using the university's internal (fictional) records instead of guessing. No Tavily.

## Setup

```bash
cd week-1 && npm install && cp .env.example .env   # add OPENAI_API_KEY
cd 04-university-helpdesk
npm start                                          # http://localhost:3004
```

## Endpoint

`POST /helpdesk/chat` with `{ "prompt": "<non-blank string, ≤ 2000 chars>" }`

```bash
curl -s localhost:3004/helpdesk/chat -H 'Content-Type: application/json' -d '{"prompt":"What happens if my attendance is 70%?"}'
```

`200 { "response": "..." }`, `400` invalid prompt / malformed JSON, `502` upstream failure or empty answer.

## Design

| File | Responsibility |
| --- | --- |
| `src/data.js` | Starter data, kept separate from prompts and user input |
| `src/lookup.js` | Plain JS lookup: lower-cases, trims, collapses spaces and maps common wordings (`exams` → `examination`, `fee` → `fees`). Unknown topic → `{ found: false, availableTopics }`, never an invented policy |
| `src/tools.js` | `tool()` wrapper: name `get_university_information`, a description listing the known topics, Zod schema `z.object({ topic: z.string().trim().min(1).max(60) })`. Logs every execution: `[tool] get_university_information({"topic":"fees"}) -> found "fees"` |
| `src/agent.js` | `createAgent` with the tool. The system prompt lists topic **names only**, so policy facts must come from the tool. Requires one call per topic, no invented consequences, and treats eligibility as not a guarantee |

Changing `src/data.js` changes the answers immediately, with no retraining.

## Tests

`npm test` (offline): lookup normalisation, not-found results, `tool.invoke` with valid input and Zod rejection of invalid input, routes. `npm run test:live` (9/9 live): library at 9 PM, closing-time paraphrase, fee deadline, 70% attendance, exams **and** fees (two tool calls), hostel Wi-Fi (not available), 9.2 CGPA scholarship (eligible to apply, not guaranteed), late assignment, empty prompt (400). See [`test-results/RESULTS.md`](test-results/RESULTS.md) for each answer with its tool-execution log.
