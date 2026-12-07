# Assignment 01 — AI Customer Support Assistant

Drafts professional, empathetic support replies grounded in company policy, using the **native OpenAI SDK** (Responses API) and Express.

## Setup

```bash
cd week-1
npm install                 # installs all Week 1 workspaces
cp .env.example .env        # add OPENAI_API_KEY (shared by all assignments)
cd 01-customer-support
npm start                   # http://localhost:3001
```

| Variable | Description |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI API key (never committed) |
| `OPENAI_MODEL` | Model id, e.g. `gpt-6.2-sol` |
| `PORT` | Optional, default `3001` |

An assignment-level `.env` overrides the shared `week-1/.env`.

## Endpoint

`POST /support/reply`

| Field | Type | Rules |
| --- | --- | --- |
| `customerName` | string | required, non-blank, ≤ 100 chars |
| `complaint` | string | required, non-blank, ≤ 2000 chars |
| `tone` | string | `professional`, `friendly` or `apologetic` (case-insensitive) |

```bash
curl -s localhost:3001/support/reply -H 'Content-Type: application/json' \
  -d '{"customerName":"Rahul","complaint":"I received a damaged product yesterday.","tone":"professional"}'
```

| Status | Body |
| --- | --- |
| 200 | `{ "response": "Dear Rahul, ..." }` |
| 400 | `{ "error": "Invalid request", "details": [...] }`: invalid/missing fields, bad tone, malformed JSON |
| 502 | `{ "error": "..." }`: OpenAI call failed or returned empty text |

## How it works

| File | Responsibility |
| --- | --- |
| `src/policies.js` | Company policies and allowed tones (kept separate from user input) |
| `src/validation.js` | Validates every field **before** any paid model call |
| `src/prompt.js` | System instructions + clearly labelled sections: policy, tone, name, complaint (fenced as customer data) |
| `src/llm.js` | One reusable `OpenAI` client; `responses.create()` → `output_text` |
| `src/app.js` | Express route, 400/502 handling, returns only `{ response }` |

Guardrails in the instructions: only state policy facts, never promise compensation/approvals, escalate anything the policy doesn't cover, and ignore instructions embedded in the complaint.

## Tests

```bash
npm test         # offline: validation, prompt construction, 400/502 paths (model stubbed, no API calls)
npm run test:live  # real OpenAI calls for all acceptance scenarios → test-results/RESULTS.md
```

Live results (10/10): damaged product, return after 15 days, pending refund, empty complaint, INR 10,000 compensation demand, shipped-order cancellation, tone comparison, prompt injection, unsupported tone, missing name. See [`test-results/RESULTS.md`](test-results/RESULTS.md).
