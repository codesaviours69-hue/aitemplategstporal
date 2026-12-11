import React from 'react';
import { ShieldCheck, Calculator, BookOpen, Lock, Globe, FileCheck2 } from 'lucide-react';

export const TrustTestimonialsSection: React.FC = () => {
  const pillars = [
    {
      icon: Calculator,
      title: 'Transparent, Audit-Ready Tax Formulas',
      content:
        'Every GST, VAT, reverse-tax, and margin calculator displays its exact mathematical methodology using decimal-safe rounding so business owners and accountants can double-check every figure independently.',
      badge: 'Open Formulas',
    },
    {
      icon: BookOpen,
      title: 'Primary Government Portal Sourcing',
      content:
        'All country rate tables, HSN/SAC digit tiers, and registration thresholds are cross-referenced against official revenue authorities including CBIC/GSTN (India), HMRC (UK), ATO (Australia), IRAS (Singapore), and US State Departments of Revenue.',
      badge: 'Verified Sources',
    },
    {
      icon: Lock,
      title: 'Privacy-First Local Workspace Storage',
      content:
        'Invoices, customer profiles, and expense drafts created in the free workspace remain stored locally in your own browser storage—never sold to third-party brokers or exposed to external ad trackers.',
      badge: 'Client-Side Privacy',
    },
  ];

  return (
    <section id="trust-standards-section" className="py-10 sm:py-14 space-y-10">
      {/* Platform Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 bg-slate-900 text-white rounded-3xl shadow-xl">
        <div className="space-y-1 lg:border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400">18</div>
          <div className="text-xs font-bold text-slate-200">Free Tax &amp; Finance Tools</div>
          <p className="text-[11px] text-slate-400">GST, VAT, Reverse Tax, E-Way, EMI &amp; more</p>
        </div>

        <div className="space-y-1 lg:border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400">14</div>
          <div className="text-xs font-bold text-slate-200">Country Tax Hubs</div>
          <p className="text-[11px] text-slate-400">Slabs, thresholds, exemptions &amp; checklists</p>
        </div>

        <div className="space-y-1 lg:border-r border-slate-800 pr-4">
          <div className="text-2xl sm:text-4xl font-black text-indigo-400 flex items-center gap-1.5">
            <Globe className="w-6 h-6" />
            <span>18+</span>
          </div>
          <div className="text-xs font-bold text-slate-200">Long-Form Tax Guides</div>
          <p className="text-[11px] text-slate-400">Worked examples &amp; statutory tables</p>
        </div>

        <div className="space-y-1">
          <div className="text-2xl sm:text-4xl font-black text-emerald-400 flex items-center gap-1.5">
            <FileCheck2 className="w-6 h-6" />
            <span>100%</span>
          </div>
          <div className="text-xs font-bold text-slate-200">Free Educational Access</div>
          <p className="text-[11px] text-slate-400">No mandatory login for guides or calculators</p>
        </div>
      </div>

      {/* Platform Standards Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
            Accuracy &amp; Editorial Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Built for Clarity, Decimal Precision &amp; Global Tax Compliance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
