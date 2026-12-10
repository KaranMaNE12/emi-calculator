export function calculateEmi({ principal, annualRate, months }) {
  const r = annualRate / 12 / 100; // monthly rate
  // At 0% interest the standard formula divides by zero.
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}
