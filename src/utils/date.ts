/**
 * Dates are stored as "YYYY-MM-DD" strings. Parsing them with `new Date(iso)`
 * treats them as UTC midnight, which shows the previous day in US time zones,
 * so we build local dates from the parts instead.
 */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISODate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDate(iso: string): string {
  return parseISODate(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** ISO date strings compare correctly as plain strings. */
export function isBefore(a: string, b: string): boolean {
  return a < b;
}
