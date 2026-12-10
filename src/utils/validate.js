import { LIMITS } from '../constants/limits';
import { formatCurrency } from './format';

export function toMonths(tenure, unit) {
  return unit === 'years' ? Number(tenure) * 12 : Number(tenure);
}

function checkNumber(raw, label) {
  if (String(raw).trim() === '') return `Enter ${label}.`;
  if (Number.isNaN(Number(raw))) return `${label} must be a number.`;
  return null;
}

// Returns an object of error messages; empty object means valid.
export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const { amount: a, rate: r, tenureMonths: t } = LIMITS;

  errors.amount = checkNumber(amount, 'a loan amount');
  if (!errors.amount) {
    const n = Number(amount);
    if (n < a.min || n > a.max)
      errors.amount = `Amount must be between ${formatCurrency(a.min)} and ${formatCurrency(a.max)}.`;
  }

  errors.rate = checkNumber(rate, 'an interest rate');
  if (!errors.rate) {
    const n = Number(rate);
    if (n < r.min || n > r.max) errors.rate = `Rate must be between ${r.min}% and ${r.max}%.`;
  }

  errors.tenure = checkNumber(tenure, 'a tenure');
  if (!errors.tenure) {
    const months = toMonths(tenure, unit);
    if (!Number.isInteger(months)) errors.tenure = 'Tenure must be a whole number of months.';
    else if (months < t.min || months > t.max)
      errors.tenure = `Tenure must be between ${t.min} month and ${t.max / 12} years.`;
  }

  Object.keys(errors).forEach((k) => !errors[k] && delete errors[k]);
  return errors;
}
