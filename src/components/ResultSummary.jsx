import { formatCurrency } from '../utils/format';

export default function ResultSummary({ result, principal }) {
  if (!result) {
    return (
      <section className="result empty" aria-live="polite">
        <p>Fill in every field to see your monthly EMI.</p>
      </section>
    );
  }

  const interestPct = (result.totalInterest / result.totalPayment) * 100;

  return (
    <section className="result" aria-live="polite">
      <p className="emi-label">Your monthly EMI</p>
      <p className="emi-value">{formatCurrency(result.emi)}</p>
      <p className="emi-note">Interest makes up {Math.round(interestPct)}% of everything you repay.</p>

      <div className="split" role="img"
        aria-label={`Principal ${Math.round(100 - interestPct)} percent, interest ${Math.round(interestPct)} percent`}>
        <span className="split-principal" style={{ width: `${100 - interestPct}%` }} />
        <span className="split-interest" style={{ width: `${interestPct}%` }} />
      </div>

      <dl className="stats">
        <div className="stat"><dt><i className="dot principal" />Principal</dt><dd>{formatCurrency(principal)}</dd></div>
        <div className="stat"><dt><i className="dot interest" />Total interest</dt><dd>{formatCurrency(result.totalInterest)}</dd></div>
        <div className="stat"><dt>Total payment</dt><dd>{formatCurrency(result.totalPayment)}</dd></div>
      </dl>
    </section>
  );
}

