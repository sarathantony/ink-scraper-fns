function buildFullRangeFrequencies(docs, fields = []) {
  const counts = initializeCounts();

  if (
    !Array.isArray(docs) ||
    docs.length === 0 ||
    !Array.isArray(fields) ||
    fields.length === 0
  ) {
    return counts;
  }

  for (const doc of docs) {
    for (const field of fields) {
      const arr = doc[field];
      if (!Array.isArray(arr) || arr.length === 0) continue;
      incrementCounts(arr, counts);
    }
  }

  return counts;
}

function initializeCounts() {
  const counts = {};
  for (let i = 0; i <= 9999; i++) {
    counts[String(i).padStart(4, "0")] = 0;
  }
  return counts;
}

function incrementCounts(arr, counts) {
  for (const raw of arr) {
    const key = normalizeKey(raw);
    if (!key) continue;
    counts[key] += 1;
  }
}

function normalizeKey(raw) {
  const s = String(raw).trim();
  if (!/^\d{1,4}$/.test(s)) return null;
  return s.padStart(4, "0");
}

module.exports = { buildFullRangeFrequencies };
