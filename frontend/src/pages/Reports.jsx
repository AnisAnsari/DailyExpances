import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils';

function cn(...args) { return args.filter(Boolean).join(' '); }

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('monthly');

  useEffect(() => {
    fetch('/api/data/')
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <p className="text-slate-400 text-lg">No data found</p>
        <Link to="/upload" className="btn-primary">Upload File</Link>
      </div>
    );
  }

  const summary = tab === 'monthly' ? data.monthly_summary : data.yearly_summary;

  return (
    <div className="px-4 md:px-8 py-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text">Reports</h1>
        <p className="text-slate-400 mt-1">Monthly and yearly summaries</p>
      </div>

      <div className="flex gap-2 mb-6">
        {['monthly', 'yearly'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium transition-all',
              tab === t
                ? 'bg-indigo-500/20 text-indigo-400'
                : 'text-slate-400 hover:bg-slate-800/60'
            )}
          >
            {t === 'monthly' ? 'Monthly' : 'Yearly'}
          </button>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase">{tab === 'monthly' ? 'Month' : 'Year'}</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Salary</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Expense</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Savings</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3 font-medium text-white">{tab === 'monthly' ? `${row.month} ${row.year}` : row.year}</td>
                  <td className="px-4 py-3 text-right text-green-400">{formatCurrency(row.salary)}</td>
                  <td className="px-4 py-3 text-right text-red-400">{formatCurrency(row.expense)}</td>
                  <td className={cn('px-4 py-3 text-right font-medium', row.savings >= 0 ? 'text-green-400' : 'text-red-400')}>
                    {formatCurrency(row.savings)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-white/10 font-semibold">
                <td className="px-4 py-3 text-white">Total</td>
                <td className="px-4 py-3 text-right text-green-400">{formatCurrency(summary.reduce((s, r) => s + r.salary, 0))}</td>
                <td className="px-4 py-3 text-right text-red-400">{formatCurrency(summary.reduce((s, r) => s + r.expense, 0))}</td>
                <td className="px-4 py-3 text-right text-indigo-400">{formatCurrency(summary.reduce((s, r) => s + r.savings, 0))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
