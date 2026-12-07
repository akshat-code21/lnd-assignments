// Deterministic business logic. The LLM never does arithmetic — it only reads these results.
// None of these functions mutate the input array.
import { expenses as defaultExpenses, monthlyBudget as defaultBudget, CURRENCY } from "./data.js";

const normalize = (s) => String(s).toLowerCase().trim();
const percent = (part, whole) => (whole === 0 ? 0 : Math.round((part / whole) * 1000) / 10);

export function getTotalExpenses(expenses = defaultExpenses) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return { currency: CURRENCY, totalSpent: total, transactionCount: expenses.length };
}

export function getCategoryExpenses(category, expenses = defaultExpenses) {
  const wanted = normalize(category);
  const matches = expenses.filter((e) => normalize(e.category) === wanted);
  if (matches.length === 0) {
    return {
      found: false,
      category: wanted,
      message: `No expenses are recorded under "${wanted}".`,
      recordedCategories: [...new Set(expenses.map((e) => e.category))],
    };
  }
  const total = matches.reduce((sum, e) => sum + e.amount, 0);
  return { found: true, currency: CURRENCY, category: wanted, totalSpent: total, transactionCount: matches.length };
}

export function getExpenseBreakdown(expenses = defaultExpenses) {
  const totals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount; // accumulate amounts, not counts
    return acc;
  }, {});
  const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);
  const categories = Object.entries(totals)
    .map(([category, amount]) => ({ category, amount, percentOfTotal: percent(amount, grandTotal) }))
    .sort((a, b) => b.amount - a.amount || a.category.localeCompare(b.category));
  const top = categories[0]?.amount ?? 0;
  return {
    currency: CURRENCY,
    totalSpent: grandTotal,
    categories,
    highestCategories: categories.filter((c) => c.amount === top).map((c) => c.category),
  };
}

/** Budget status; with proposedAmount, also reports whether that extra spend fits. */
export function getBudgetStatus({ proposedAmount } = {}, expenses = defaultExpenses, budget = defaultBudget) {
  const { totalSpent } = getTotalExpenses(expenses);
  const remaining = budget - totalSpent;
  const status = {
    currency: CURRENCY,
    monthlyBudget: budget,
    totalSpent,
    remainingBudget: remaining,
    percentUsed: percent(totalSpent, budget),
    overBudget: remaining < 0,
  };
  if (proposedAmount !== undefined) {
    const after = remaining - proposedAmount;
    status.proposedPurchase = {
      amount: proposedAmount,
      fitsInBudget: after >= 0,
      remainingAfterPurchase: after,
      exceedsBudgetBy: after < 0 ? -after : 0,
    };
  }
  return status;
}
