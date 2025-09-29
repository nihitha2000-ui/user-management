// src/utils/formUtils.js
export const isFieldRequired = (schema, fieldName) => {
  const field = schema?.fields?.[fieldName];
  if (!field) return false;

  const tests = field.tests.map((t) => t.OPTIONS?.name);
  return tests.includes("required");
};