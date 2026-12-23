export function toDateKey(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calculateWorkingDays(
  startDate: Date,
  endDate: Date,
  holidays: Date[] = [],
  workDays: number[] = [1, 2, 3, 4, 5],
): number {
  if (endDate < startDate) return 0;
  const holidaySet = new Set(holidays.map(toDateKey));
  const workDaySet = new Set(workDays);

  let count = 0;
  const cursor = new Date(
    Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate()),
  );
  const end = new Date(
    Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate()),
  );

  while (cursor <= end) {
    const dayOfWeek = cursor.getUTCDay(); // 0=Min, 1=Sen .. 6=Sab
    const normalizedDay = dayOfWeek === 0 ? 7 : dayOfWeek; // 1=Sen .. 7=Min
    if (workDaySet.has(normalizedDay) && !holidaySet.has(toDateKey(cursor))) {
      count += 1;
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return count;
}

export function hasDateOverlap(
  startA: Date,
  endA: Date,
  startB: Date,
  endB: Date,
): boolean {
  return startA <= endB && startB <= endA;
}

export interface LedgerEntry {
  delta: number;
}

export function computeBalanceFromLedger(entries: LedgerEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.delta, 0);
}
