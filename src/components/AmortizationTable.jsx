import { useMemo } from 'react';
import { buildSchedule } from '../utils/amortization';
import { downloadScheduleCsv } from '../utils/csv';
import { formatCurrency } from '../utils/format';

export default function AmortizationTable({ loan }) {
  const { rows } = useMemo(() => buildSchedule(loan), [loan]);

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Payment schedule</h2>
        <button type="button" className="btn" onClick={() => downloadScheduleCsv(rows)}>
          Download CSV
        </button>
      </div>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Payment schedule table">
        <table>
          <thead>
            <tr><th>Month</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.month}>
                <td>{r.month}</td>
                <td>{formatCurrency(r.payment)}</td>
                <td>{formatCurrency(r.principal)}</td>
                <td>{formatCurrency(r.interest)}</td>
                <td>{formatCurrency(r.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
