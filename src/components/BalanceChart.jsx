import { useMemo, useState } from 'react';
import { buildSchedule } from '../utils/amortization';
import { formatCurrency } from '../utils/format';

const W = 640, H = 260, M = { t: 14, r: 14, b: 30, l: 52 };
const compact = new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 });
const TICKS = [0, 0.25, 0.5, 0.75, 1];

export default function BalanceChart({ loan }) {
  const { rows } = useMemo(() => buildSchedule(loan), [loan]);
  const [hover, setHover] = useState(null);

  const data = useMemo(() => {
    let cum = 0;
    return [
      { month: 0, balance: loan.principal, interest: 0 },
      ...rows.map((r) => ({ month: r.month, balance: r.balance, interest: (cum += r.interest) })),
    ];
  }, [rows, loan]);

  const n = data.length - 1;
  const yMax = Math.max(loan.principal, data[n].interest);
  const x = (m) => M.l + (m / n) * (W - M.l - M.r);
  const y = (v) => H - M.b - (v / yMax) * (H - M.t - M.b);
  const line = (key) => data.map((d, i) => `${i ? 'L' : 'M'}${x(d.month).toFixed(1)} ${y(d[key]).toFixed(1)}`).join(' ');
  const area = `${line('balance')} L${x(n)} ${y(0)} L${x(0)} ${y(0)} Z`;

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    setHover(Math.max(0, Math.min(n, Math.round(((px - M.l) / (W - M.l - M.r)) * n))));
  };
  const point = data[hover ?? n];

  return (
    <section className="panel">
      <h2>Balance over time</h2>
      <p className="hint">How your outstanding loan falls while the interest you have paid builds up.</p>

      <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img"
        aria-label="Line chart of outstanding balance and cumulative interest paid over the loan tenure"
        onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {TICKS.map((f) => (
          <g key={f}>
            <line className="grid" x1={M.l} x2={W - M.r} y1={y(yMax * f)} y2={y(yMax * f)} />
            <text className="axis" x={M.l - 8} y={y(yMax * f) + 4} textAnchor="end">₹{compact.format(yMax * f)}</text>
            <text className="axis" x={x(n * f)} y={H - 8} textAnchor="middle">{+((n * f) / 12).toFixed(1)}y</text>
          </g>
        ))}
        <path className="area-balance" d={area} />
        <path className="line-balance" d={line('balance')} />
        <path className="line-interest" d={line('interest')} />
        {hover !== null && (
          <g>
            <line className="cursor" x1={x(hover)} x2={x(hover)} y1={M.t} y2={H - M.b} />
            <circle className="pt-balance" cx={x(hover)} cy={y(data[hover].balance)} r="4.5" />
            <circle className="pt-interest" cx={x(hover)} cy={y(data[hover].interest)} r="4.5" />
          </g>
        )}
      </svg>

      <div className="readout" aria-live="polite">
        <span className="readout-month">{hover === null ? 'End of loan' : `Month ${point.month}`}</span>
        <span><i className="dot principal" />Balance {formatCurrency(point.balance)}</span>
        <span><i className="dot interest" />Interest paid {formatCurrency(point.interest)}</span>
      </div>
    </section>
  );
}
