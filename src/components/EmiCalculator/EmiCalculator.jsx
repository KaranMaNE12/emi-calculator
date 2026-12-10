import { useEmiCalculator } from '../../hooks/useEmiCalculator';
import LoanForm from '../LoanForm';
import ResultSummary from '../ResultSummary';
import BalanceChart from '../BalanceChart';
import PrepaymentSimulator from '../PrepaymentSimulator';
import AmortizationTable from '../AmortizationTable';
import './EmiCalculator.css';

export default function EmiCalculator() {
  const { values, setField, errors, loan, result } = useEmiCalculator();

  return (
    <div className="emi">
      <header className="emi-header">
        <h1>Loan EMI calculator</h1>
        <p>Estimate your monthly payment, see how interest adds up, and test the effect of prepaying.</p>
      </header>

      <div className="emi-grid">
        <LoanForm values={values} errors={errors} onChange={setField} />
        <ResultSummary result={result} principal={Number(values.amount)} />
      </div>

      {loan && (
        <>
          <BalanceChart loan={loan} />
          <PrepaymentSimulator loan={loan} />
          <AmortizationTable loan={loan} />
        </>
      )}
    </div>
  );
}
