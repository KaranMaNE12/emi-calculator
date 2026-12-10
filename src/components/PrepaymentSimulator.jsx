import { useMemo, useState } from 'react';
import { buildSchedule } from '../utils/amortization';
import { formatCurrency, formatDuration } from '../utils/format';

export default function PrepaymentSimulator({ loan }) {
  const [extra, setExtra] = useState('');

  const error =
    extra.trim() === '' ? null
    : Number.isNaN(Number(extra)) ? 'Enter a valid amount.'
    : Number(extra) < 0 ? 'Amount cannot be negative.'
    : Number(extra) > loan.principal ? 'Amount cannot exceed the loan amount.'
    : null;

  const outcome = useMemo(() => {
    if (error || extra.trim() === '') return null;
    const base = buildSchedule(loan);
    const fast = buildSchedule({ ...loan, extra: Number(extra) });
    return {
      interestSaved: base.totalInterest - fast.totalInterest,
      monthsSaved: base.months - fast.months,
      newTenure: fast.months,
    };
  }, [loan, extra, error]);

  return (
    <section className="panel">
      <h2>Prepayment simulator</h2>
      <p className="hint">See what paying extra every month does to your loan.</p>
      <div className="field">
        <label htmlFor="extra">Extra payment per month</label>
        <div className={`control ${error ? 'has-error' : ''}`}>
          <span className="prefix">₹</span>
          <input id="extra" type="number" inputMode="numeric" min="0" placeholder="e.g. 5000" value={extra}
            onChange={(e) => setExtra(e.target.value)} aria-invalid={Boolean(error)}
            aria-describedby="extra-error" />
        </div>
        <p id="extra-error" className="error" role="alert">{error}</p>
      </div>
      {outcome && (
        <dl className="breakdown" aria-live="polite">
          <div><dt>Interest saved</dt><dd>{formatCurrency(outcome.interestSaved)}</dd></div>
          <div><dt>Time saved</dt><dd>{formatDuration(outcome.monthsSaved)}</dd></div>
          <div className="total"><dt>New tenure</dt><dd>{formatDuration(outcome.newTenure)}</dd></div>
        </dl>
      )}
    </section>
  );
}

