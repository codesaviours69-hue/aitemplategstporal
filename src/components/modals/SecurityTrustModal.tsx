import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Lock, Trash2, Download, CheckCircle2, X, EyeOff, HardDrive } from 'lucide-react';

export interface SecurityTrustModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityTrustModal: React.FC<SecurityTrustModalProps> = ({ isOpen, onClose }) => {
  const { showToast, businesses, invoices, customers } = useApp();

  if (!isOpen) return null;

  const handleExportData = () => {
    try {
      const exportData = {
        businesses,
        invoices,
        customers,
        exportedAt: new Date().toISOString(),
        platform: 'AITemplate.in Local Workspace',
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aitemplate-workspace-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Workspace JSON backup exported successfully!', 'success');
    } catch {
      showToast('Export failed', 'error');
    }
  };

  const handlePurgeData = () => {
    if (confirm('Are you sure you want to clear all local workspace data from this browser? This action cannot be undone.')) {
      localStorage.clear();
      showToast('All local workspace data cleared successfully', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden">
        <div className="flex items-start justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                Local Workspace Privacy &amp; Data Controls
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                How AITemplate.in stores workspace drafts and lets you export or clear your browser data
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Close privacy modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <HardDrive className="w-4 h-4" />
              <span>Browser-Local Storage</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Workspace invoices, customers, and expense entries are stored locally in your own browser storage rather than uploaded to a shared marketing database.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <EyeOff className="w-4 h-4" />
              <span>No Sale of Accounting Records</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              We do not sell, rent, or transfer your local invoice drafts or business profiles to third-party data brokers.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <Lock className="w-4 h-4" />
              <span>HTTPS Transport</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              All pages and assets on AITemplate.in are served over HTTPS to protect traffic in transit between your browser and our host.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Full Export &amp; Delete Control</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Download a JSON backup of your local workspace at any time or erase all locally saved data in one click.
            </p>
          </div>
        </div>

        <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-3">
          <div>
            <h4 className="text-xs font-bold text-slate-900">Your Data Portability &amp; Reset Tools</h4>
            <p className="text-[11px] text-slate-600">Export your workspace JSON backup or clear local browser storage anytime.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleExportData}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON Backup</span>
            </button>
            <button
              type="button"
              onClick={handlePurgeData}
              className="px-4 py-2 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Local Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
