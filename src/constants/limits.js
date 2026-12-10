// Single source of truth for validation and UI hints.
export const LIMITS = {
  amount: { min: 10000, max: 100000000 }, // ₹10,000 – ₹10 crore
  rate: { min: 0, max: 50 }, // % per year
  tenureMonths: { min: 1, max: 360 }, // up to 30 years
};

export const DEFAULTS = { amount: '', rate: '', tenure: '', unit: 'years' };
