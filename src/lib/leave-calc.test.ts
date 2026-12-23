import { describe, expect, it } from 'vitest';
import {
  calculateWorkingDays,
  computeBalanceFromLedger,
  hasDateOverlap,
} from './leave-calc';

describe('leave-calc', () => {
  it('calculates working days excluding weekends and holidays', () => {
    // 2026-08-14 (Fri) to 2026-08-18 (Tue) -> Fri, Mon, Tue = 3, minus 17 Aug (Mon) holiday = 2
    const start = new Date('2026-08-14T00:00:00.000Z');
    const end = new Date('2026-08-18T00:00:00.000Z');
    const holidays = [new Date('2026-08-17T00:00:00.000Z')];
    expect(calculateWorkingDays(start, end, holidays)).toBe(2);
  });

  it('returns 0 when endDate is before startDate', () => {
    const start = new Date('2026-08-18T00:00:00.000Z');
    const end = new Date('2026-08-14T00:00:00.000Z');
    expect(calculateWorkingDays(start, end)).toBe(0);
  });

  it('detects overlapping date ranges', () => {
    const a1 = new Date('2026-09-01T00:00:00.000Z');
    const a2 = new Date('2026-09-05T00:00:00.000Z');
    const b1 = new Date('2026-09-04T00:00:00.000Z');
    const b2 = new Date('2026-09-08T00:00:00.000Z');
    const c1 = new Date('2026-09-06T00:00:00.000Z');
    const c2 = new Date('2026-09-10T00:00:00.000Z');

    expect(hasDateOverlap(a1, a2, b1, b2)).toBe(true);
    expect(hasDateOverlap(a1, a2, c1, c2)).toBe(false);
  });

  it('computes balance from ledger entries including deduction and correction', () => {
    const entries = [
      { delta: 12 }, // alokasi awal
      { delta: -3 }, // disetujui final HRD
      { delta: 3 },  // koreksi pembatalan
      { delta: -2 }, // cuti baru
    ];
    expect(computeBalanceFromLedger(entries)).toBe(10);
  });
});
