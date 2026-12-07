const LIMITS = { topic: 100, difficulty: 50, question: 1000, candidateAnswer: 5000 };

/** Requires four non-blank strings. Whitespace-only answers are rejected. */
export function validateEvaluationRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { errors: ["Request body must be a JSON object."] };
  }
  const errors = [];
  const value = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const raw = body[field];
    if (typeof raw !== "string" || raw.trim() === "") {
      errors.push(`${field} must be a non-empty string.`);
    } else if (raw.trim().length > max) {
      errors.push(`${field} must be at most ${max} characters.`);
    } else {
      value[field] = raw.trim();
    }
  }
  return errors.length ? { errors } : { errors, value };
}
