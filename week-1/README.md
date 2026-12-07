# Week 1 — AI Engineering Assignments (OpenAI edition)

Six independent Express backends. The course brief uses Gemini; these solutions use **OpenAI** throughout:

| Course brief | This solution |
| --- | --- |
| `@google/genai` (native SDK) | `openai` (native SDK, Responses API) |
| `@langchain/google` `ChatGoogle` | `@langchain/openai` `ChatOpenAI` (`useResponsesApi: true`) |
| `@langchain/tavily`, `langchain` `createAgent` / `tool`, `zod` | same |

| # | Assignment | Port | Endpoint | Concept | Live tests |
| --- | --- | --- | --- | --- | --- |
| 01 | [Customer Support Assistant](01-customer-support/) | 3001 | `POST /support/reply` | Native SDK | 10/10 |
| 02 | [Interview Feedback System](02-interview-evaluator/) | 3002 | `POST /interview/evaluate` | LangChain `invoke` | 8/8 |
| 03 | [Career Research Assistant](03-career-research/) | 3003 | `POST /career/analyze` | Agent + Tavily | 7/7 |
| 04 | [University Helpdesk Agent](04-university-helpdesk/) | 3004 | `POST /helpdesk/chat` | Custom tool | 9/9 |
| 05 | [Smart Expense Assistant](05-expense-assistant/) | 3005 | `POST /expenses/chat` | Four custom tools | 9/9 |
| 06 | [Shopping Advisor](06-shopping-advisor/) | 3006 | `POST /shopping/chat` | Custom tools + Tavily | 9/9 |

## Quick start

```bash
cd week-1
npm install                 # npm workspaces: one install for all six
cp .env.example .env        # OPENAI_API_KEY, OPENAI_MODEL, TAVILY_API_KEY
npm start -w 04-university-helpdesk    # or: cd 04-university-helpdesk && npm start
```

Each assignment folder is self-contained, with its own `package.json`, `.env.example`, README, `src/` and tests, and can also be installed on its own. It loads its own `.env` first and falls back to the shared `week-1/.env`.

## Testing

```bash
npm test             # offline unit/route tests for all six (no API calls, no cost)
npm run test:live    # live acceptance tests against OpenAI/Tavily (uses credits)
```

Each live run writes `test-results/RESULTS.md` with every request, the HTTP status, the verbatim response and the **server terminal log** (actual tool executions). These reports take the place of screenshots. For Postman screenshots, import the ready-made collection in [`postman/`](postman/) and run `npm run start:all`; see [postman/README.md](postman/README.md). Postman screenshots of every request are in [`screenshots/`](screenshots/), in one folder per assignment and numbered in collection order.

Last live run: `gpt-6-luna` (OpenAI's newest low-cost tier), **52/52** automated checks passed. AI wording varies between runs.

## Common conventions

- Requests are validated before any model call → `400 { error, details }`; malformed JSON → `400`.
- Upstream AI failure or empty answer → `502` with a generic message. Success → `200 { "response": "<text>" }`.
- Agents return only the final AI text. Tool calls are logged on the server, never sent to the client.
- User text and web results are treated as data, not instructions. The model comes from `OPENAI_MODEL`.
- Optional bonus challenges were not implemented.
