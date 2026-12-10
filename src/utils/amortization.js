
import { calculateEmi } from './emi';

// Month-by-month schedule. `extra` is an additional payment made every month.
export function buildSchedule({ principal, annualRate, months, extra = 0 }) {
  const r = annualRate / 12 / 100;
  const { emi } = calculateEmi({ principal, annualRate, months });
  const rows = [];
  let balance = principal;
  let totalInterest = 0;

  for (let m = 1; m <= months && balance > 0.005; m++) {
    const interest = balance * r;
    const principalPart = Math.min(emi - interest + extra, balance);
    balance -= principalPart;
    totalInterest += interest;
    rows.push({
      month: m,
      payment: principalPart + interest,
      principal: principalPart,
      interest,
      balance: Math.max(balance, 0),
    });
  }
  return { rows, totalInterest, months: rows.length };
}
