import { useMemo, useState } from 'react';
import { DEFAULTS } from '../constants/limits';
import { calculateEmi } from '../utils/emi';
import { toMonths, validate } from '../utils/validate';

export function useEmiCalculator() {
  const [values, setValues] = useState(DEFAULTS);
  const [touched, setTouched] = useState({});

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const allErrors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(allErrors).length === 0;

  // Only show an error once the person has interacted with that field.
  const errors = useMemo(
    () => Object.fromEntries(Object.entries(allErrors).filter(([field]) => touched[field])),
    [allErrors, touched]
  );

  // Clean numeric loan object, or null while inputs are incomplete or invalid.
  const loan = useMemo(
    () =>
      isValid
        ? {
            principal: Number(values.amount),
            annualRate: Number(values.rate),
            months: toMonths(values.tenure, values.unit),
          }
        : null,
    [values, isValid]
  );
  const result = useMemo(() => (loan ? calculateEmi(loan) : null), [loan]);

  return { values, setField, errors, loan, result };
}
