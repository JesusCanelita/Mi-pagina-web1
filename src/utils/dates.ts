/** Returns today's date string YYYY-MM-DD in local time */
export function todayKey(): string {
  return localDateKey(new Date());
}

/** Returns yesterday's date string YYYY-MM-DD in local time */
export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return localDateKey(d);
}

/** Formats a Date to YYYY-MM-DD */
export function localDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Returns true if current hour is within grace window 00:00–03:59 */
export function isGraceWindow(): boolean {
  const h = new Date().getHours();
  return h >= 0 && h < 4;
}

/** Formats a YYYY-MM-DD string to "Lun 14 Jul" */
export function formatDateDisplay(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Returns the last N day keys (YYYY-MM-DD) in ascending order,
 * starting from startDate (inclusive) going backwards.
 */
export function getLastNDays(n: number, fromDate?: string): string[] {
  const result: string[] = [];
  const d = fromDate ? new Date(fromDate + 'T12:00:00') : new Date();
  for (let i = n - 1; i >= 0; i--) {
    const target = new Date(d);
    target.setDate(d.getDate() - i);
    result.push(localDateKey(target));
  }
  return result;
}

/** Checks if two YYYY-MM-DD strings are more than 24h apart */
export function moreThan24hApart(a: string, b: string): boolean {
  if (!a || !b) return false;
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.abs(da.getTime() - db.getTime()) > 24 * 60 * 60 * 1000;
}
