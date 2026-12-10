import { describe, it, expect } from 'vitest';
import { calculateEmi } from './emi';
import { buildSchedule } from './amortization';

const loan = { principal: 1000000, annualRate: 8.5, months: 240 };

describe('calculateEmi', () => {
  it('matches the standard formula', () => {
    expect(calculateEmi(loan).emi).toBeCloseTo(8678.23, 1);
  });
  it('handles 0% interest without dividing by zero', () => {
    const r = calculateEmi({ principal: 1200, annualRate: 0, months: 12 });
    expect(r.emi).toBe(100);
    expect(r.totalInterest).toBe(0);
  });
});

describe('buildSchedule', () => {
  it('ends with a zero balance after all months', () => {
    const { rows } = buildSchedule(loan);
    expect(rows).toHaveLength(240);
    expect(rows[239].balance).toBeCloseTo(0, 2);
  });
  it('total interest matches the EMI result', () => {
    expect(buildSchedule(loan).totalInterest).toBeCloseTo(calculateEmi(loan).totalInterest, 0);
  });
  it('extra payments cut tenure and interest', () => {
    const base = buildSchedule(loan);
    const fast = buildSchedule({ ...loan, extra: 5000 });
    expect(fast.months).toBeLessThan(base.months);
    expect(fast.totalInterest).toBeLessThan(base.totalInterest);
  });
});
