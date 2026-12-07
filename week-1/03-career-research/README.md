# Assignment 03 — AI Career Research Assistant

A search-enabled **LangChain agent** (`createAgent` + **Tavily Search**) that researches current job requirements for a role and location, compares them with the student's skills, and returns a four-week roadmap with real source links.

## Setup

```bash
cd week-1 && npm install && cp .env.example .env   # add OPENAI_API_KEY and TAVILY_API_KEY
cd 03-career-research
npm start                                          # http://localhost:3003
```

Variables: `OPENAI_API_KEY`, `OPENAI_MODEL`, `TAVILY_API_KEY`, optional `PORT` (default 3003).

## Endpoint

`POST /career/analyze`

| Field | Type | Rules |
| --- | --- | --- |
| `targetRole` | string | required, non-blank |
| `currentSkills` | string[] | required array; may be empty (= beginner); items non-blank, deduplicated |
| `experienceLevel` | string | required, non-blank |
| `location` | string | required, non-blank |

```bash
curl -s localhost:3003/career/analyze -H 'Content-Type: application/json' -d '{
  "targetRole":"Backend Developer","currentSkills":["JavaScript","Node.js","Express","MongoDB"],
  "experienceLevel":"Fresher","location":"India"}'
```

Response `200 { "response": "1. Current market requirements ...\n...\n6. Sources\nhttps://..." }` with sections: market requirements, strengths, gaps & priorities, four-week roadmap, projects, sources. `400` for invalid input, `502` for upstream failure or an empty answer.

## Design

- **Agent** (`src/agent.js`): `createAgent({ model: ChatOpenAI, tools: [TavilySearch({ maxResults: 5, searchDepth: "basic" })], systemPrompt })`. The prompt requires searching before making market claims, treats web text as untrusted, forbids invented vacancies/statistics/links, and asks for 2–3 focused searches.
- **Final answer only**: `finalAnswerText()` returns the last AI message; the full trace (`tavily_search` queries + result previews) is logged to the terminal, never sent to the client.
- **Grounded sources** (`src/sources.js`), enforced in code, not just in the prompt:
  - URLs in the answer that Tavily did not return are replaced with `[unverified link removed]`.
  - If the model cites no URLs, the retrieved ones are appended.
  - If every search fails (or none runs), a fixed disclosure is prepended: *"live job-market search failed… treat the guidance below as general advice"*.

## Tests

`npm test` (offline: validation, URL grounding, failure counting, routes) and `npm run test:live` (7/7 live): frontend/React, backend/Node.js, AI Engineer with no skills, Berlin location, **search failure** (Tavily with an invalid key → disclosure and no URLs), missing role (400), non-array skills (400). Reports: [`test-results/RESULTS.md`](test-results/RESULTS.md) and [`test-results/search-failure/RESULTS.md`](test-results/search-failure/RESULTS.md), each including the agent's tool-call log.
