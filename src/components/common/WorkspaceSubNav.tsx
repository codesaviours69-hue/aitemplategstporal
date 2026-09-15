import React from 'react';
import { useApp, AppView } from '../../context/AppContext';
import {
  FileText,
  Plus,
  Users,
  Package,
  Receipt,
  BarChart3,
  LayoutDashboard,
  Settings,
  ShieldCheck,
} from 'lucide-react';

interface WorkspaceSubNavProps {
  activeTab: AppView;
}

export const WorkspaceSubNav: React.FC<WorkspaceSubNavProps> = ({ activeTab }) => {
  const { setCurrentView } = useApp();

  const tabs: { label: string; view: AppView; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Invoices', view: 'invoices', icon: FileText },
    { label: '+ New Invoice', view: 'invoice-new', icon: Plus },
    { label: 'Customers', view: 'customers', icon: Users },
    { label: 'Client Portal', view: 'client-portal', icon: ShieldCheck },
    { label: 'Products', view: 'products', icon: Package },
    { label: 'Expenses & ITC', view: 'expenses', icon: Receipt },
    { label: 'Tax Reports', view: 'reports', icon: BarChart3 },
    { label: 'Overview', view: 'dashboard', icon: LayoutDashboard },
    { label: 'Settings', view: 'settings', icon: Settings },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 no-scrollbar mb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.view;
        return (
          <button
            key={tab.view}
            onClick={() => setCurrentView(tab.view)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              isActive
                ? 'bg-indigo-600 text-white shadow-xs shadow-indigo-200'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 hover:text-slate-900'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
