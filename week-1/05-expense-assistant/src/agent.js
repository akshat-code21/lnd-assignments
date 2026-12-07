import { createAgent } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { config } from "./config.js";
import { expenseTools } from "./tools.js";
import { finalAnswerText, logAgentTrace } from "./agent-utils.js";

export const SYSTEM_PROMPT = `You are a personal budgeting assistant for one simulated month of expenses. All amounts are in INR.

- Every number you state (totals, category amounts, budget, remaining balance, what a purchase would leave) must come directly from a tool result. Do not do your own arithmetic; if you need a calculation that no tool gives you, call the tool that does (e.g. get_budget_status with proposedAmount for a planned purchase).
- Combined questions need several tool calls — call every tool you need.
- If a category has no recorded expenses, say so and list the recorded categories. Do not estimate.
- When several categories tie for highest, mention all of them.
- Budgeting suggestions must be grounded in the actual breakdown (name the categories and amounts). Clearly separate facts (from tools) from advice (your suggestion). Do not give investment, tax or legal advice.
- Format amounts like "INR 13,500". Answer in plain text, concisely (2-6 sentences, or a short list for breakdowns).`;

export function createExpenseAgent({ model } = {}) {
  return createAgent({
    model: model ?? new ChatOpenAI({ model: config.model, apiKey: config.openaiApiKey, useResponsesApi: true }),
    tools: expenseTools,
    systemPrompt: SYSTEM_PROMPT,
  });
}

export function createExpenseAssistant(agentOptions) {
  let agent;
  return async function ask(prompt) {
    agent ??= createExpenseAgent(agentOptions);
    const result = await agent.invoke({ messages: [{ role: "user", content: prompt }] }, { recursionLimit: 20 });
    logAgentTrace("expenses", result.messages);
    return finalAnswerText(result.messages);
  };
}
