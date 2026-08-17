import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 12 } } } },
  scales: {
    x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } },
  },
};

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export default function ExpenseChart({ data }) {
  const months = data.monthly_summary.map((m) => m.month.slice(0, 3));
  const salaries = data.monthly_summary.map((m) => m.salary);
  const expenses = data.monthly_summary.map((m) => m.expense);
  const savings = data.monthly_summary.map((m) => m.savings);

  const barData = {
    labels: months,
    datasets: [
      { label: 'Salary', data: salaries, backgroundColor: 'rgba(34,197,94,0.7)' },
      { label: 'Expense', data: expenses, backgroundColor: 'rgba(239,68,68,0.7)' },
    ],
  };

  const savingsData = {
    labels: months,
    datasets: [
      { label: 'Savings', data: savings, borderColor: '#818cf8', backgroundColor: 'rgba(129,140,248,0.1)', fill: true, tension: 0.4 },
    ],
  };

  const catEntries = Object.entries(data.categories).sort((a, b) => b[1] - a[1]);
  const pieData = {
    labels: catEntries.map(([k]) => k),
    datasets: [{
      data: catEntries.map(([, v]) => v),
      backgroundColor: ['#6366f1', '#06b6d4', '#22c55e', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#64748b'],
    }],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Monthly Income vs Expense</h3>
        <div className="h-72">
          <Bar data={barData} options={chartOptions} />
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Monthly Savings Trend</h3>
        <div className="h-72">
          <Bar data={savingsData} options={chartOptions} />
        </div>
      </div>

      <div className="glass-card p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-white mb-4">Expense Breakdown by Category</h3>
        <div className="h-80 max-w-md mx-auto">
          <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 15 } } } }} />
        </div>
      </div>
    </div>
  );
}
