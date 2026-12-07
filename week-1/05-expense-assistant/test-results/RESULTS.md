# Assignment 05 — AI Smart Expense Assistant — Live Test Results

- Run at: 2026-12-07T06:33:27.409Z
- Model: `gpt-6.2-sol`
- Automated checks passed: **9/9** (HTTP status plus deterministic content checks where defined).
- AI wording varies between runs; the responses below are copied verbatim from this run.

| # | Scenario | Expected | HTTP | Content check | Time |
| --- | --- | --- | --- | --- | ---: |
| 1 | How much have I spent? | INR 13,500 | 200 ✅ | ✅ | 4.5s |
| 2 | How much did I spend on food? | INR 2,200 | 200 ✅ | ✅ | 4.4s |
| 3 | Which category is highest? | Shopping | 200 ✅ | ✅ | 4.4s |
| 4 | How much budget remains? | INR 6,500 | 200 ✅ | ✅ | 4.5s |
| 5 | Can I spend another INR 8,000? | Exceeds budget by INR 1,500 | 200 ✅ | ✅ | 4.7s |
| 6 | How can I reduce expenses? | Suggestions grounded in breakdown | 200 ✅ | ✅ | 5.5s |
| 7 | How much did I spend on rent? | No recorded category | 200 ✅ | ✅ | 5.0s |
| 8 | Combined: highest category and budget left | Shopping INR 5,500; INR 6,500 left | 200 ✅ | ✅ | 5.5s |
| 9 | Empty prompt | HTTP 400 | 400 ✅ | — | 0.0s |

## 1. How much have I spent?

**Expected:** INR 13,500

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "How much have I spent?"
}
```

**Response:** HTTP 200

```json
{
  "response": "You’ve spent INR 13,500 this month across 10 transactions."
}
```

**Server terminal log**

```text
[tool] get_total_expenses({}) -> {"currency":"INR","totalSpent":13500,"transactionCount":10}
[expenses] tool #1: get_total_expenses({}) -> success: {"currency":"INR","totalSpent":13500,"transactionCount":10}
```

## 2. How much did I spend on food?

**Expected:** INR 2,200

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "How much did I spend on food?"
}
```

**Response:** HTTP 200

```json
{
  "response": "You spent INR 2,200 on food this month across 3 transactions."
}
```

**Server terminal log**

```text
[tool] get_category_expenses({"category":"food"}) -> {"found":true,"currency":"INR","category":"food","totalSpent":2200,"transactionCount":3}
[expenses] tool #1: get_category_expenses({"category":"food"}) -> success: {"found":true,"currency":"INR","category":"food","totalSpent":2200,"transactionCount":3}
```

## 3. Which category is highest?

**Expected:** Shopping

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "Which category is highest?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Shopping was your highest spending category this month at INR 5,500, accounting for 40.7% of your total spending."
}
```

**Server terminal log**

```text
[tool] get_expense_breakdown({}) -> {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percentOfTotal":16.3},{"category":"food","amount":2200,"percentOfTotal":16.3},{"category":"travel","amount":1800,"percentOfTotal":13.3},{"category":"utilities","amount":1800,"percentOfTotal":13.3}],"highestCategories":["shopping"]}
[expenses] tool #1: get_expense_breakdown({}) -> success: {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percen…
```

## 4. How much budget remains?

**Expected:** INR 6,500

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "How much budget remains?"
}
```

**Response:** HTTP 200

```json
{
  "response": "You have INR 6,500 left in your monthly budget. You’ve spent INR 13,500 out of INR 20,000."
}
```

**Server terminal log**

```text
[tool] get_budget_status({}) -> {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false}
[expenses] tool #1: get_budget_status({}) -> success: {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false}
```

## 5. Can I spend another INR 8,000?

**Expected:** Exceeds budget by INR 1,500

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "Can I spend another INR 8,000?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Not within this month’s budget. You have INR 6,500 left, so spending another INR 8,000 would put you INR 1,500 over budget."
}
```

**Server terminal log**

```text
[tool] get_budget_status({"proposedAmount":8000}) -> {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false,"proposedPurchase":{"amount":8000,"fitsInBudget":false,"remainingAfterPurchase":-1500,"exceedsBudgetBy":1500}}
[expenses] tool #1: get_budget_status({"proposedAmount":8000}) -> success: {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false,"proposedPurchase":{"amount":8000,"fitsI…
```

## 6. How can I reduce expenses?

**Expected:** Suggestions grounded in breakdown

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "How can I reduce expenses?"
}
```

**Response:** HTTP 200

```json
{
  "response": "This month, you spent INR 13,500. Shopping was your largest expense at INR 5,500, followed by food and entertainment at INR 2,200 each.\n\nStart with shopping: review your purchases for anything nonessential and defer those buys. If you want to cut further, swap a paid outing for a free one or replace a takeout meal with a meal at home."
}
```

**Server terminal log**

```text
[tool] get_expense_breakdown({}) -> {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percentOfTotal":16.3},{"category":"food","amount":2200,"percentOfTotal":16.3},{"category":"travel","amount":1800,"percentOfTotal":13.3},{"category":"utilities","amount":1800,"percentOfTotal":13.3}],"highestCategories":["shopping"]}
[expenses] tool #1: get_expense_breakdown({}) -> success: {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percen…
```

## 7. How much did I spend on rent?

**Expected:** No recorded category

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "How much did I spend on rent?"
}
```

**Response:** HTTP 200

```json
{
  "response": "There are no expenses recorded under rent this month. The recorded categories are food, travel, shopping, entertainment, and utilities."
}
```

**Server terminal log**

```text
[tool] get_category_expenses({"category":"rent"}) -> {"found":false,"category":"rent","message":"No expenses are recorded under \"rent\".","recordedCategories":["food","travel","shopping","entertainment","utilities"]}
[expenses] tool #1: get_category_expenses({"category":"rent"}) -> success: {"found":false,"category":"rent","message":"No expenses are recorded under \"rent\".","recordedCategories":["food","travel","shopping","entertainment","utilitie…
```

## 8. Combined: highest category and budget left

**Expected:** Shopping INR 5,500; INR 6,500 left

**Request:** `POST /expenses/chat`

```json
{
  "prompt": "Where am I spending the most money and how much budget is left?"
}
```

**Response:** HTTP 200

```json
{
  "response": "Shopping is your biggest expense at INR 5,500, accounting for 40.7% of your spending this month. You have INR 6,500 left in your monthly budget of INR 20,000."
}
```

**Server terminal log**

```text
[tool] get_expense_breakdown({}) -> {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percentOfTotal":16.3},{"category":"food","amount":2200,"percentOfTotal":16.3},{"category":"travel","amount":1800,"percentOfTotal":13.3},{"category":"utilities","amount":1800,"percentOfTotal":13.3}],"highestCategories":["shopping"]}
[tool] get_budget_status({}) -> {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false}
[expenses] tool #1: get_expense_breakdown({}) -> success: {"currency":"INR","totalSpent":13500,"categories":[{"category":"shopping","amount":5500,"percentOfTotal":40.7},{"category":"entertainment","amount":2200,"percen…
[expenses] tool #2: get_budget_status({}) -> success: {"currency":"INR","monthlyBudget":20000,"totalSpent":13500,"remainingBudget":6500,"percentUsed":67.5,"overBudget":false}
```

## 9. Empty prompt

**Expected:** HTTP 400

**Request:** `POST /expenses/chat`

```json
{
  "prompt": ""
}
```

**Response:** HTTP 400

```json
{
  "error": "Invalid request",
  "details": [
    "prompt must be a non-empty string."
  ]
}
```
