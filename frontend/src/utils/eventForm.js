export const toPlainEventData = (data) => {
  if (!data) return {};
  if (data instanceof Map) return Object.fromEntries(data);
  if (typeof data === "object" && !Array.isArray(data)) return { ...data };
  return {};
};

export const toEditableEventData = (data, fields = []) => {
  const out = toPlainEventData(data);
  fields.forEach((f) => {
    if (f.fieldType === "date" && out[f.fieldName]) {
      const d = new Date(out[f.fieldName]);
      if (!Number.isNaN(d.getTime())) {
        out[f.fieldName] = d.toISOString().slice(0, 10);
      }
    }
  });
  return out;
};

export const normalizeEventFieldValues = (normalizedData, fields = []) => {
  const next = { ...normalizedData };
  fields.forEach((f) => {
    if (f.fieldType === "number") {
      const raw = next[f.fieldName];
      if (raw === "" || raw === undefined || raw === null) {
        delete next[f.fieldName];
      } else {
        const n = Number(raw);
        if (Number.isFinite(n)) next[f.fieldName] = n;
        else delete next[f.fieldName];
      }
    }

    if (f.fieldType === "boolean") {
      next[f.fieldName] =
        next[f.fieldName] === true || next[f.fieldName] === "true";
    }
  });
  return next;
};
