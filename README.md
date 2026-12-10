# Loan EMI Calculator

A responsive loan EMI calculator built with React and plain JavaScript. Enter a loan amount, interest rate and tenure to see your monthly EMI, total interest and total payment, then explore how the loan behaves over time.

## Features

- **EMI calculation** with total interest and total payment
- **Live input validation** with clear inline error messages
- **Sliders synced with number inputs** for amount, rate and tenure
- **Tenure in years or months**
- **Balance over time chart** showing the outstanding balance and cumulative interest, with a hover readout for any month
- **Prepayment simulator** showing interest saved and time saved when you pay extra each month
- **Payment schedule** with a month-by-month breakdown of principal, interest and balance
- **CSV export** of the payment schedule
- **Indian currency formatting** (₹ with 12,34,567 digit grouping)
- **Light and dark mode** that follows your system setting
- **Accessible** labels, error announcements and keyboard-friendly controls

## Tech stack

- React (hooks and function components)
- Vite
- Plain JavaScript (ES modules)
- Plain CSS with custom properties
- Vitest for unit tests
- ESLint and Prettier

## Getting started

Requires Node.js 20.19 or newer.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# run unit tests
npm test

# lint the code
npm run lint

# create a production build
npm run build
```

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount (principal)
- `r` = monthly interest rate = annual rate / 12 / 100
- `n` = tenure in months

When the interest rate is 0%, the formula would divide by zero, so the EMI is simply `P / n`.

The calculation logic lives in `utils/` as pure functions with no React code, so it is easy to test. The hook connects that logic to the UI, and the components stay small and focused on display.

## Validation limits

| Field | Allowed range |
| --- | --- |
| Loan amount | ₹10,000 to ₹10,00,00,000 |
| Interest rate | 0% to 50% per year |
| Tenure | 1 month to 30 years |

Limits are defined in one place, `src/constants/limits.js`.

