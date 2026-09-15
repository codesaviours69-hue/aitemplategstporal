import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  Receipt,
  CreditCard,
  BarChart3,
  Users2,
  Settings,
  ShieldCheck,
  Globe,
  Calculator,
  LogOut,
  ChevronDown,
  Building2,
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    currentBusiness,
    businesses,
    setCurrentBusinessId,
    currentUser,
    logoutUser,
    setIsOnboardingOpen,
  } = useApp();

  const navLinks: { label: string; view: AppView; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Overview', view: 'dashboard', icon: LayoutDashboard },
    { label: 'Invoices', view: 'invoices', icon: FileText },
    { label: 'Customers', view: 'customers', icon: Users },
    { label: 'Catalog', view: 'products', icon: Package },
    { label: 'Expenses', view: 'expenses', icon: Receipt },
    { label: 'Payments', view: 'payments', icon: CreditCard },
    { label: 'Tax & Reports', view: 'reports', icon: BarChart3 },
    { label: 'Team & RBAC', view: 'team', icon: Users2 },
    { label: 'Settings', view: 'settings', icon: Settings },
    { label: 'Admin Panel', view: 'admin', icon: ShieldCheck },
  ];

  return (
    <aside id="dashboard-sidebar" className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 min-h-screen">
      {/* Workspace Switcher Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-2 text-white font-bold text-base hover:text-indigo-400 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="AITemplate Logo" className="w-full h-full object-contain rounded-md" />
            </div>
            <span>AI<span className="text-indigo-400">Template</span></span>
          </button>
        </div>

        {/* Current Active Business Card */}
        <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
              Active Workspace
            </span>
            <span className="text-[10px] bg-indigo-950 text-indigo-300 px-1.5 py-0.5 rounded-sm border border-indigo-800 font-mono">
              {currentBusiness.country} • {currentBusiness.taxType}
            </span>
          </div>
          <div className="font-semibold text-white text-xs truncate">
            {currentBusiness.name}
          </div>
          <div className="text-[11px] text-slate-400 font-mono truncate">
            {currentBusiness.taxNumber || 'Unregistered'}
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Workspace Modules
        </div>
        {navLinks.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.label}
              onClick={() => setCurrentView(item.view)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all text-left ${
                isActive
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-950'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Tax Tools Button */}
        <div className="pt-3">
          <button
            onClick={() => setCurrentView('tools')}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-indigo-900/40 hover:bg-indigo-900/60 border border-indigo-700/50 text-indigo-200 hover:text-white transition-all shadow-xs group"
          >
            <div className="flex items-center gap-2.5">
              <Calculator className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-xs font-bold text-white">Statutory Tax Tools</div>
                <div className="text-[10px] text-indigo-300">9 Interactive Calculators</div>
              </div>
            </div>
          </button>
        </div>
      </nav>

      {/* User Profile & Footer */}
      <div className="p-3 border-t border-slate-800 space-y-2">
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/60">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-indigo-700 text-white flex items-center justify-center font-bold text-xs shrink-0">
              {currentUser?.name?.slice(0, 2).toUpperCase() || 'US'}
            </div>
            <div className="overflow-hidden text-left">
              <div className="text-xs font-semibold text-white truncate">{currentUser?.name || 'Guest User'}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">{currentUser?.role || 'VIEWER'}</div>
            </div>
          </div>
          <button
            onClick={logoutUser}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700 rounded-lg transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setCurrentView('home')}
          className="w-full py-1.5 text-center text-xs text-slate-400 hover:text-white transition-colors"
        >
          ← Return to Public Website
        </button>
      </div>
    </aside>
  );
};
