import { TrendingUp, TrendingDown, PiggyBank, FileText } from 'lucide-react';

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

const cards = [
  { key: 'total_salary', label: 'Total Salary', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10' },
  { key: 'total_expense', label: 'Total Expense', icon: TrendingDown, color: 'text-red-400', bg: 'bg-red-500/10' },
  { key: 'total_savings', label: 'Total Savings', icon: PiggyBank, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  { key: 'total_records', label: 'Total Records', icon: FileText, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
];

export default function SummaryCards({ summary }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map(({ key, label, icon: Icon, color, bg }) => (
        <div key={key} className="glass-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className={`p-2 rounded-lg ${bg}`}>
              <Icon size={20} className={color} />
            </div>
            <span className="text-sm text-slate-400">{label}</span>
          </div>
          <p className={`text-2xl font-bold ${color}`}>
            {key === 'total_records' ? summary[key] : formatCurrency(summary[key])}
          </p>
        </div>
      ))}
    </div>
  );
}
