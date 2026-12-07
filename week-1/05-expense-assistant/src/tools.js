import { tool } from "langchain";
import * as z from "zod";
import { getTotalExpenses, getCategoryExpenses, getExpenseBreakdown, getBudgetStatus } from "./expenses.js";

const logged = (name, fn) => async (input = {}) => {
  const result = fn(input);
  console.log(`[tool] ${name}(${JSON.stringify(input)}) -> ${JSON.stringify(result)}`);
  return JSON.stringify(result);
};

export const totalExpensesTool = tool(logged("get_total_expenses", () => getTotalExpenses()), {
  name: "get_total_expenses",
  description: "Returns the total amount spent this month (INR) across all categories and the number of transactions.",
  schema: z.object({}),
});

export const categoryExpensesTool = tool(logged("get_category_expenses", ({ category }) => getCategoryExpenses(category)), {
  name: "get_category_expenses",
  description: "Returns the total spent (INR) in ONE spending category, e.g. food or travel. Reports found:false with the recorded categories if nothing is recorded for that category.",
  schema: z.object({
    category: z.string().trim().min(1).max(50).describe("Spending category name, e.g. food, travel, shopping, entertainment, utilities"),
  }),
});

export const expenseBreakdownTool = tool(logged("get_expense_breakdown", () => getExpenseBreakdown()), {
  name: "get_expense_breakdown",
  description: "Returns spending grouped by category (amount and % of total, highest first) plus the highest category. Use it to compare categories or ground saving suggestions.",
  schema: z.object({}),
});

export const budgetStatusTool = tool(logged("get_budget_status", (input) => getBudgetStatus(input)), {
  name: "get_budget_status",
  description: "Returns the monthly budget, total spent and remaining balance (INR). Pass proposedAmount to check whether an additional purchase fits and by how much it would exceed the budget.",
  schema: z.object({
    proposedAmount: z.number().finite().positive().max(10_000_000).optional()
      .describe("Optional extra amount in INR the user is considering spending"),
  }),
});

export const expenseTools = [totalExpensesTool, categoryExpensesTool, expenseBreakdownTool, budgetStatusTool];
