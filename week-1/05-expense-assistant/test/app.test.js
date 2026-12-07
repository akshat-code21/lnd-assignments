import { test } from "node:test";
import assert from "node:assert/strict";
import { expenses } from "../src/data.js";
import { getTotalExpenses, getCategoryExpenses, getExpenseBreakdown, getBudgetStatus } from "../src/expenses.js";
import { expenseTools, budgetStatusTool, categoryExpensesTool } from "../src/tools.js";
import { createApp } from "../src/app.js";

test("reference values match the assignment table", () => {
  assert.equal(getTotalExpenses().totalSpent, 13500);
  const byCat = Object.fromEntries(getExpenseBreakdown().categories.map((c) => [c.category, c.amount]));
  assert.deepEqual(byCat, { food: 2200, travel: 1800, shopping: 5500, entertainment: 2200, utilities: 1800 });
  assert.deepEqual(getExpenseBreakdown().highestCategories, ["shopping"]);
  assert.equal(getBudgetStatus().remainingBudget, 6500);
  assert.equal(getCategoryExpenses(" FOOD ").totalSpent, 2200);
});

test("proposed purchase of INR 8,000 exceeds budget by INR 1,500", () => {
  const p = getBudgetStatus({ proposedAmount: 8000 }).proposedPurchase;
  assert.deepEqual(p, { amount: 8000, fitsInBudget: false, remainingAfterPurchase: -1500, exceedsBudgetBy: 1500 });
  assert.equal(getBudgetStatus({ proposedAmount: 6500 }).proposedPurchase.fitsInBudget, true);
});

test("unknown category, empty data, over-budget", () => {
  const rent = getCategoryExpenses("rent");
  assert.equal(rent.found, false);
  assert.ok(rent.recordedCategories.includes("food"));
  assert.equal(getTotalExpenses([]).totalSpent, 0);
  assert.deepEqual(getExpenseBreakdown([]).categories, []);
  assert.equal(getBudgetStatus({}, [{ category: "x", amount: 25000 }]).overBudget, true);
});

test("starter data is not mutated", () => {
  const before = JSON.stringify(expenses);
  getExpenseBreakdown(); getBudgetStatus({ proposedAmount: 1 }); getCategoryExpenses("food");
  assert.equal(JSON.stringify(expenses), before);
});

test("four independent tools with Zod validation", async () => {
  assert.deepEqual(expenseTools.map((t) => t.name), ["get_total_expenses", "get_category_expenses", "get_expense_breakdown", "get_budget_status"]);
  assert.equal(JSON.parse(await budgetStatusTool.invoke({})).remainingBudget, 6500);
  assert.equal(JSON.parse(await budgetStatusTool.invoke({ proposedAmount: 8000 })).proposedPurchase.exceedsBudgetBy, 1500);
  await assert.rejects(() => budgetStatusTool.invoke({ proposedAmount: -5 }));
  await assert.rejects(() => categoryExpensesTool.invoke({ category: 5 }));
});

test("route: 400 before the agent, 502 on failure", async () => {
  let calls = 0;
  const server = createApp({ ask: async () => { calls++; throw new Error("x"); } }).listen(0);
  await new Promise((r) => server.once("listening", r));
  const url = `http://127.0.0.1:${server.address().port}/expenses/chat`;
  const post = (body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  try {
    assert.equal((await post({})).status, 400);
    assert.equal(calls, 0);
    assert.equal((await post({ prompt: "total?" })).status, 502);
  } finally { server.close(); }
});
