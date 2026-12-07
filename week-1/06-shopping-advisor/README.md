# Assignment 06 — AI Shopping Advisor and Market Comparison Agent

A **LangChain agent** that combines three custom store tools with **Tavily Search**. Store facts come from the catalogue; web search is used only for external price comparisons or market research.

## Setup

```bash
cd week-1 && npm install && cp .env.example .env   # add OPENAI_API_KEY and TAVILY_API_KEY
cd 06-shopping-advisor
npm start                                          # http://localhost:3006
```

## Endpoint

`POST /shopping/chat` with `{ "prompt": "..." }`

```bash
curl -s localhost:3006/shopping/chat -H 'Content-Type: application/json' -d '{"prompt":"I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?"}'
```

`200 { "response": "..." }`, `400` invalid prompt, `502` upstream failure or empty answer.

## Tools

| Tool | Type | Zod input | Behaviour |
| --- | --- | --- | --- |
| `search_product` | custom | `productName` | Exact match on the normalised name, else every query word must match. Ambiguous → lists the candidates; unknown → `found: false` + the catalogue |
| `filter_products` | custom | `category`, `maxPrice?` (≥ 0, **inclusive**), `minRamGB?` (> 0) | Filtered in JS. RAM is parsed from `"16GB"`; products without RAM (accessories) never satisfy a RAM filter. Out-of-stock items are returned with `inStock: false` |
| `check_stock` | custom | `productName` | Units in stock and `available` |
| `tavily_search` | external | query | External prices/specs only. Says nothing about our stock |

## Guardrails (`src/agent.js`)

- The prompt keeps store facts, online findings (each with its URL) and the recommendation clearly separated.
- Out-of-stock products are never recommended as purchasable.
- If model/configuration details differ or are missing, the comparison is labelled approximate rather than like-for-like.
- Enforced in code: URLs that Tavily didn't return are stripped. If search ran but none were cited, the retrieved sources are appended. If every search failed, a disclosure is prepended.

## Tests

`npm test` (offline): exact/partial/unknown/ambiguous lookup, the inclusive INR 60,000 boundary (Dell included), RAM filtering, accessories, zero stock, no mutation, Zod rejections, routes.

`npm run test:live` (9/9 live). The traces show:
- **Internal lookups only:** MacBook Air price, laptops ≤ INR 60,000 (Dell flagged out of stock), Dell availability, and the 16 GB recommendation (ASUS Vivobook).
- **Internal + Tavily:** the ASUS online-price comparison, which notes the configurations may differ.
- **Multiple filters:** the laptop + accessories bundle (INR 60,000).
- **No tools at all:** "What is an operating system?"
- **Other cases:** an unknown product, and an empty prompt (400).

See [`test-results/RESULTS.md`](test-results/RESULTS.md).

Not implemented (optional bonus): a bundle-price calculator tool. The bundle total in the live run was added up by the model.
