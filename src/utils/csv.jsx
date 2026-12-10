export function downloadScheduleCsv(rows) {
  const header = 'Month,Payment,Principal,Interest,Balance';
  const lines = rows.map((r) =>
    [r.month, ...[r.payment, r.principal, r.interest, r.balance].map((v) => v.toFixed(2))].join(',')
  );
  const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'emi-schedule.csv';
  a.click();
  URL.revokeObjectURL(url);
}
