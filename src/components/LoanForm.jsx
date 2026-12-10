import { LIMITS } from '../constants/limits';

function Slider({ label, min, max, step, value, onChange }) {
  const n = Number(value);
  const v = Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min;
  return (
    <input className="slider" type="range" aria-label={`${label} slider`} min={min} max={max}
      step={step} value={v} style={{ '--pct': `${((v - min) / (max - min)) * 100}%` }}
      onChange={(e) => onChange(e.target.value)} />
  );
}

function Field({ id, label, error, prefix, suffix, slider, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`control ${error ? 'has-error' : ''}`}>
        {prefix && <span className="prefix">{prefix}</span>}
        {children}
        {suffix}
      </div>
      {slider}
      <p id={`${id}-error`} className="error" role="alert">{error}</p>
    </div>
  );
}

export default function LoanForm({ values, errors, onChange }) {
  const handle = (name) => (e) => onChange(name, e.target.value);
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': `${name}-error` });
  const years = values.unit === 'years';

  return (
    <form className="loan-form" onSubmit={(e) => e.preventDefault()} noValidate>
      <Field id="amount" label="Loan amount" prefix="₹" error={errors.amount}
        slider={<Slider label="Loan amount" min={LIMITS.amount.min} max={10000000} step={10000}
          value={values.amount} onChange={(v) => onChange('amount', v)} />}>
        <input id="amount" type="number" inputMode="numeric" placeholder="e.g. 1000000" value={values.amount}
          onChange={handle('amount')} {...aria('amount')} />
      </Field>

      <Field id="rate" label="Interest rate (per year)" error={errors.rate}
        suffix={<span className="suffix">%</span>}
        slider={<Slider label="Interest rate" min={LIMITS.rate.min} max={20} step={0.1}
          value={values.rate} onChange={(v) => onChange('rate', v)} />}>
        <input id="rate" type="number" inputMode="decimal" step="0.05" placeholder="e.g. 8.5" value={values.rate}
          onChange={handle('rate')} {...aria('rate')} />
      </Field>

      <Field id="tenure" label="Loan tenure" error={errors.tenure}
        suffix={
          <select aria-label="Tenure unit" value={values.unit} onChange={handle('unit')}>
            <option value="years">years</option>
            <option value="months">months</option>
          </select>
        }
        slider={<Slider label="Loan tenure" min={1} max={years ? 30 : LIMITS.tenureMonths.max} step={1}
          value={values.tenure} onChange={(v) => onChange('tenure', v)} />}>
        <input id="tenure" type="number" inputMode="numeric" placeholder="e.g. 20" value={values.tenure}
          onChange={handle('tenure')} {...aria('tenure')} />
      </Field>
    </form>
  );
}

