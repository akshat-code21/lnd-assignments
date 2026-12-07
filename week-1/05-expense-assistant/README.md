# Assignment 05 — AI Smart Expense Assistant

A **multi-tool LangChain agent** that answers natural-language questions about one month of expenses. All arithmetic is deterministic JavaScript; the model only reads tool results and explains them.

## Setup

```bash
cd week-1 && npm install && cp .env.example .env   # add OPENAI_API_KEY
cd 05-expense-assistant
npm start                                          # http://localhost:3005
```

## Endpoint

`POST /expenses/chat` with `{ "prompt": "..." }`

```bash
curl -s localhost:3005/expenses/chat -H 'Content-Type: application/json' \
  -d '{"prompt":"Where am I spending the most money and how much budget is left?"}'
# {"response":"Shopping is your biggest expense at INR 5,500 ... You have INR 6,500 left in your monthly budget of INR 20,000."}
```

`400` invalid prompt, `502` upstream failure or empty answer.

## Tools

| Tool | Zod input | Returns |
| --- | --- | --- |
| `get_total_expenses` | `{}` | `totalSpent`, `transactionCount` |
| `get_category_expenses` | `{ category: string }` | category total, or `found: false` + `recordedCategories` |
| `get_expense_breakdown` | `{}` | per-category amount and % (highest first), `highestCategories` (handles ties) |
| `get_budget_status` | `{ proposedAmount?: positive number }` | budget, spent, remaining; with `proposedAmount`, also `fitsInBudget`, `remainingAfterPurchase` and `exceedsBudgetBy` |

The guide allows the optional `proposedAmount` on the budget tool. It means "Can I spend another INR 8,000?" is answered with JavaScript arithmetic (exceeds by INR 1,500), not by the model.

The business logic lives in `src/expenses.js`. It uses `filter`/`reduce` and never mutates the frozen starter data. Every tool call is logged: `[tool] get_budget_status({"proposedAmount":8000}) -> {...}`.

## Tests

`npm test` (offline): reference table values, the INR 8,000 → INR 1,500 overspend case, unknown category, empty data, no mutation, Zod validation, routes. `npm run test:live` (9/9 live): total 13,500, food 2,200, highest = shopping, remaining 6,500, +8,000 exceeds by 1,500, grounded saving tips, rent (no recorded category), combined question (two tool calls), empty prompt (400). See [`test-results/RESULTS.md`](test-results/RESULTS.md).
