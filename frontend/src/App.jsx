import { BrowserRouter, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { useState } from 'react';
import UploadPage from './pages/UploadPage';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import { Upload, LayoutDashboard, Table, Wallet, ChevronLeft, ChevronRight } from 'lucide-react';

const navItems = [
  { icon: Upload, label: 'Upload', to: '/upload' },
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: Table, label: 'Reports', to: '/reports' },
];

function Sidebar({ collapsed, toggle }) {
  return (
    <aside className={`hidden lg:flex flex-col h-screen fixed left-0 top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-r border-white/5 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className={`flex items-center gap-3 px-6 h-16 border-b border-white/5 ${collapsed ? 'justify-center px-0' : ''}`}>
        <Wallet className="w-7 h-7 text-indigo-400 shrink-0" />
        {!collapsed && <span className="text-lg font-bold gradient-text whitespace-nowrap">ExpenseFlow</span>}
      </div>
      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {navItems.map(({ icon: Icon, label, to }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${collapsed ? 'justify-center px-0' : ''} ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'}`} title={collapsed ? label : undefined}>
                <Icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-3 pb-4">
        <button onClick={toggle} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-all">
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <><ChevronLeft className="w-5 h-5" /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  );
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <Sidebar collapsed={collapsed} toggle={() => setCollapsed(!collapsed)} />
        <main className={`flex-1 transition-all duration-300 ${collapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
          <Routes>
            <Route path="/" element={<Navigate to="/upload" replace />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
