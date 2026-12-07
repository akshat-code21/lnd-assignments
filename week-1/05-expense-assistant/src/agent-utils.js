// Helpers for working with a LangChain agent's message history.
// The client only ever receives the final AI text; the full trace is logged on the server.

/** Plain text from an AIMessage whose content may be a string or an array of content blocks. */
export function messageText(message) {
  if (!message) return "";
  if (typeof message.text === "string" && message.text) return message.text;
  const { content } = message;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map((b) => (typeof b === "string" ? b : b?.type === "text" ? b.text ?? "" : "")).join("");
  }
  return "";
}

/** The final answer: text of the last AI message that is not requesting more tool calls. */
export function finalAnswerText(messages = []) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m?.type !== "ai") continue;
    if (Array.isArray(m.tool_calls) && m.tool_calls.length) return "";
    return messageText(m).trim();
  }
  return "";
}

/** Every tool call the model requested, paired with the tool result message that came back. */
export function toolExecutions(messages = []) {
  const results = new Map();
  for (const m of messages) if (m?.type === "tool") results.set(m.tool_call_id, m);
  const executions = [];
  for (const m of messages) {
    if (m?.type !== "ai" || !Array.isArray(m.tool_calls)) continue;
    for (const call of m.tool_calls) {
      const result = results.get(call.id);
      executions.push({
        name: call.name,
        args: call.args,
        executed: Boolean(result),
        status: result?.status ?? (result ? "success" : "not executed"),
        output: result ? messageText(result) : "",
      });
    }
  }
  return executions;
}

/** Logs the agent trace (tool name, arguments, short result preview) to the terminal. */
export function logAgentTrace(tag, messages, { previewChars = 160 } = {}) {
  const executions = toolExecutions(messages);
  if (!executions.length) {
    console.log(`[${tag}] agent answered directly (no tool calls)`);
    return executions;
  }
  executions.forEach((e, i) => {
    const preview = e.output.replace(/\s+/g, " ").slice(0, previewChars);
    console.log(`[${tag}] tool #${i + 1}: ${e.name}(${JSON.stringify(e.args)}) -> ${e.status}: ${preview}${e.output.length > previewChars ? "…" : ""}`);
  });
  return executions;
}
