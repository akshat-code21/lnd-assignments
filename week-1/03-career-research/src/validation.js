const STRING_FIELDS = { targetRole: 100, experienceLevel: 50, location: 100 };
const MAX_SKILLS = 50;
const MAX_SKILL_LENGTH = 60;

export function validateCareerRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { errors: ["Request body must be a JSON object."] };
  }
  const errors = [];
  const value = {};

  for (const [field, max] of Object.entries(STRING_FIELDS)) {
    const raw = body[field];
    if (typeof raw !== "string" || raw.trim() === "") errors.push(`${field} must be a non-empty string.`);
    else if (raw.trim().length > max) errors.push(`${field} must be at most ${max} characters.`);
    else value[field] = raw.trim();
  }

  const skills = body.currentSkills;
  if (!Array.isArray(skills)) {
    errors.push("currentSkills must be an array of strings (an empty array is allowed).");
  } else if (skills.length > MAX_SKILLS) {
    errors.push(`currentSkills may contain at most ${MAX_SKILLS} items.`);
  } else if (!skills.every((s) => typeof s === "string" && s.trim() !== "" && s.trim().length <= MAX_SKILL_LENGTH)) {
    errors.push(`Every item in currentSkills must be a non-empty string of at most ${MAX_SKILL_LENGTH} characters.`);
  } else {
    const seen = new Set();
    value.currentSkills = skills.map((s) => s.trim()).filter((s) => {
      const key = s.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  return errors.length ? { errors } : { errors, value };
}
