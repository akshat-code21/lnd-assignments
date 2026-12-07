import { ALLOWED_TONES } from "./policies.js";

const isNonBlankString = (value) => typeof value === "string" && value.trim().length > 0;

/**
 * Validates the request body. Returns { errors: string[], value?: {...} }.
 * An invalid request never reaches the model.
 */
export function validateSupportRequest(body) {
  const errors = [];
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { errors: ["Request body must be a JSON object."] };
  }

  const { customerName, complaint, tone } = body;

  if (!isNonBlankString(customerName)) errors.push("customerName must be a non-empty string.");
  else if (customerName.trim().length > 100) errors.push("customerName must be at most 100 characters.");

  if (!isNonBlankString(complaint)) errors.push("complaint must be a non-empty string.");
  else if (complaint.trim().length > 2000) errors.push("complaint must be at most 2000 characters.");

  if (!isNonBlankString(tone)) errors.push(`tone must be one of: ${ALLOWED_TONES.join(", ")}.`);
  else if (!ALLOWED_TONES.includes(tone.trim().toLowerCase())) {
    errors.push(`tone must be one of: ${ALLOWED_TONES.join(", ")}.`);
  }

  if (errors.length) return { errors };
  return {
    errors,
    value: {
      customerName: customerName.trim(),
      complaint: complaint.trim(),
      tone: tone.trim().toLowerCase(),
    },
  };
}
