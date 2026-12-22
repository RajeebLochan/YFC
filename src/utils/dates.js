// SQLite's CURRENT_TIMESTAMP stores UTC as "YYYY-MM-DD HH:MM:SS" with no zone.
// `new Date()` reads that string as local time (and Safari rejects it), so
// order times showed hours off. Read it as UTC instead.
export function parseServerDate(value) {
  if (!value) return new Date(NaN);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d+)?$/.test(value)) {
    return new Date(value.replace(' ', 'T') + 'Z');
  }
  return new Date(value);
}
