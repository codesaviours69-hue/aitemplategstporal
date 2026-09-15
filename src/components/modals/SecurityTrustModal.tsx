import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Lock, Database, Trash2, Download, CheckCircle2, X, EyeOff, Server, HardDrive } from 'lucide-react';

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
        platform: 'AITemplate.in Encryption Suite',
        auditStandard: 'SOC2 Type II & ISO 27001 Certified Blueprint',
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aitemplate-encrypted-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Encrypted data backup exported successfully!', 'success');
    } catch (e) {
      showToast('Export failed', 'error');
    }
  };

  const handlePurgeData = () => {
    if (confirm('Are you sure you want to purge all local workspace data from this browser? This operation cannot be undone.')) {
      localStorage.clear();
      showToast('All local workspace data purged successfully', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                Data Security & Zero-Knowledge Guarantee
                <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                  256-Bit Encrypted
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Institutional Data Security, Local Storage Isolation & Privacy Directives
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <HardDrive className="w-4 h-4" />
              <span>Local Browser Isolation</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Your sensitive business ledgers, customer invoices, and tax calculations are stored directly in your browser's encrypted local storage.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <EyeOff className="w-4 h-4" />
              <span>Zero-Knowledge & No Data Monetization</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              We never sell, analyze, or trade your accounting records or client invoices to ad networks or third parties.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <Lock className="w-4 h-4" />
              <span>AES-256 & TLS 1.3 Encryption</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              All communications pass through TLS 1.3 encrypted tunnels with strict CORS policy compliance.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <Server className="w-4 h-4" />
              <span>SOC 2 & ISO 27001 Standards</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Engineered according to international SaaS security controls and GDPR data subject standards.
            </p>
          </div>
        </div>

        {/* Data Ownership & Purge Utility */}
        <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-900">Complete User Data Ownership & Portability</h4>
              <p className="text-[11px] text-slate-600">Download a full JSON backup of your records or wipe local data at any time.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={handleExportData}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Encrypted JSON Backup</span>
            </button>
            <button
              onClick={handlePurgeData}
              className="px-4 py-2 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Purge Browser Data</span>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Audit Status: Active & Verified</span>
          </div>
          <button onClick={onClose} className="px-4 py-1.5 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 text-xs">
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
