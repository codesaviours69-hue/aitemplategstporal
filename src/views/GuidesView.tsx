import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, ShieldCheck, CheckCircle2, FileText, ArrowRight, Layers, HelpCircle } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const GuidesView: React.FC = () => {
  const { setCurrentView, setSelectedCalculator } = useApp();
  const [activeGuide, setActiveGuide] = useState<'gst' | 'vat' | 'nexus' | 'rcm' | 'itc'>('gst');

  const guideList = [
    { id: 'gst' as const, title: 'GST Architecture: Intra vs Inter-State & Dual Tax Model', subtitle: 'How CGST, SGST, and IGST operate across supply chains in federal GST systems.' },
    { id: 'vat' as const, title: 'B2B VAT Invoicing: Mandatory Statutory Elements & e-Invoicing', subtitle: 'Compliance rules for UK VAT, European Union standard invoicing, and GCC TRN models.' },
    { id: 'nexus' as const, title: 'US Sales Tax: Economic Nexus & Wayfair Thresholds Guide', subtitle: 'State-by-state economic nexus criteria, remote seller obligations, and marketplace facilitator laws.' },
    { id: 'rcm' as const, title: 'Reverse Charge Mechanism (RCM) & Self-Invoicing Blueprint', subtitle: 'When the buyer pays tax directly to the government instead of the vendor.' },
    { id: 'itc' as const, title: 'Input Tax Credit (ITC) Reconciliation & Offsetting Rules', subtitle: 'How businesses legally offset tax paid on business purchases against output tax liability.' },
  ];

  return (
    <div id="guides-hub-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
            Statutory Architecture Manuals
          </span>
          <span className="text-xs text-slate-500 font-medium">Compliance Standards</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Comprehensive Indirect Tax Frameworks & Accounting Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Deep-dive technical blueprints on indirect tax architecture, dual-split mathematics, cross-border Reverse Charge Mechanisms, and B2B electronic invoice formatting.
        </p>
      </div>

      {/* Guide Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Selector List (4 Cols) */}
        <div className="md:col-span-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 mb-2">Select Architecture Guide</div>
          {guideList.map((g) => {
            const isActive = activeGuide === g.id;
            return (
              <button
                key={g.id}
                onClick={() => setActiveGuide(g.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                <div className={`text-xs font-bold mb-1 ${isActive ? 'text-indigo-200' : 'text-indigo-600'}`}>
                  Framework 0{guideList.indexOf(g) + 1}
                </div>
                <div className={`text-sm font-bold leading-snug ${isActive ? 'text-white' : 'text-slate-900'}`}>
                  {g.title}
                </div>
                <p className={`text-xs mt-1 line-clamp-2 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {g.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Detail Pane (8 Cols) */}
        <div className="md:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          {activeGuide === 'gst' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">GST Architecture</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  The Dual-GST Model: Central vs State vs Integrated Tax
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Understanding federal indirect taxation under Goods and Services Tax (GST).
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  In a dual-GST framework (such as India and Canada), the power to tax goods and services is shared concurrently between the national (Central) government and sub-national (State/Provincial) governments.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <div className="font-bold text-slate-900 text-sm">1. Intra-State Supply</div>
                    <p className="text-xs text-slate-600">
                      When the supplier location and place of supply reside within the <strong>same state</strong>:
                    </p>
                    <ul className="text-xs space-y-1 pl-4 list-disc text-slate-700">
                      <li>Total GST Rate (e.g. 18%) is split exactly 50/50.</li>
                      <li><strong>CGST (Central GST):</strong> 9% goes to federal revenue.</li>
                      <li><strong>SGST (State GST):</strong> 9% goes to local state revenue.</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <div className="font-bold text-slate-900 text-sm">2. Inter-State Supply</div>
                    <p className="text-xs text-slate-600">
                      When supplier and place of supply reside in <strong>different states or cross-border</strong>:
                    </p>
                    <ul className="text-xs space-y-1 pl-4 list-disc text-slate-700">
                      <li><strong>IGST (Integrated GST):</strong> 18% full tax is levied.</li>
                      <li>Revenue is apportioned between Central and destination State by statutory clearinghouse.</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-2">
                  <div className="font-bold text-indigo-950 text-sm">Zero-Rated Supplies & Export of Services</div>
                  <p className="text-xs text-indigo-900/90 leading-relaxed">
                    Cross-border exports to overseas clients qualify as <strong>Zero-Rated Supplies</strong>. Businesses can export with 0% tax under a Letter of Undertaking (LUT) or pay IGST on export and claim an immediate statutory refund.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeGuide === 'vat' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">VAT Invoicing Manual</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  Statutory Value Added Tax (VAT) Invoicing Standards
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Mandatory requirements for valid B2B tax invoices in the UK, EU, and UAE.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  In VAT jurisdictions, an invoice is a legal statutory document required by the buyer to claim input tax deduction. Failure to maintain mandatory fields can invalidate tax deduction claims during audits.
                </p>

                <div className="space-y-2">
                  <div className="font-bold text-slate-900 text-sm">Mandatory 10-Point Checklist for Valid VAT Invoices:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Unique sequential invoice number without breaks',
                      'Supplier registered legal name and operational address',
                      'Supplier VAT / TRN Registration Number',
                      'Customer name and address (and customer VAT number for B2B)',
                      'Time of Supply (Tax point date) and Invoice issue date',
                      'Clear description identifying nature of goods or services',
                      'Unit price exclusive of VAT',
                      'Rate of VAT applied per line item',
                      'Total VAT amount payable formatted in local currency',
                      'If reverse charge applies: Clear statutory declaration statement',
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeGuide === 'nexus' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">US Sales Tax Nexus</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  US Economic Nexus & Post-Wayfair Remote Seller Rules
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  How out-of-state and international businesses incur sales tax collection liability.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  Following the landmark 2018 Supreme Court ruling in <em>South Dakota v. Wayfair</em>, states can legally require businesses without physical property or employees in a state to collect and remit sales tax once they exceed statutory sales thresholds.
                </p>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-900 text-sm">Common State Economic Thresholds:</div>
                  <ul className="text-xs space-y-1.5 pl-4 list-disc text-slate-700">
                    <li><strong>$100,000 in Gross Sales:</strong> Adopted by majority of states (e.g. Texas, Florida, North Carolina).</li>
                    <li><strong>$500,000 in Gross Sales:</strong> High-volume states (e.g. California, New York, Texas).</li>
                    <li><strong>200 Separate Transactions:</strong> Some states maintain transaction volume counts alongside dollar thresholds.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeGuide === 'rcm' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Reverse Charge Rules</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  Reverse Charge Mechanism (RCM) & Self-Invoicing
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  When recipient businesses remit tax directly to the government treasury.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  Under normal indirect tax mechanisms, the supplier collects tax from the buyer and pays it to the government. Under the <strong>Reverse Charge Mechanism</strong>, this statutory obligation flips: the recipient of goods/services is directly liable to remit the tax.
                </p>

                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-2">
                  <div className="font-bold text-indigo-950 text-sm">Typical Scenarios Triggering RCM:</div>
                  <ul className="text-xs space-y-1 pl-4 list-disc text-indigo-900/90">
                    <li>Import of services from overseas non-resident suppliers.</li>
                    <li>Purchases from unregistered micro-vendors by a registered business.</li>
                    <li>Specified notified categories (e.g. legal services, goods transport agency, recovery agents).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeGuide === 'itc' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Credit Offsets</span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  Input Tax Credit (ITC) Mechanics & Offsetting
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Mitigating cascading tax effects through end-to-end credit pass-through.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  The cornerstone of modern VAT and GST systems is the avoidance of "tax on tax" (cascading). Businesses act as collection agents for the government on consumer spending, netting out their business purchase taxes.
                </p>

                <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3 font-mono text-xs">
                  <div className="text-indigo-400 font-bold">Standard Net Liability Formula:</div>
                  <div className="p-3 bg-slate-800 rounded-xl">
                    Net Tax Payable = Output Tax (Collected on Sales) - Input Tax Credit (Paid on Purchases)
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => {
                setSelectedCalculator('gst');
                setCurrentView('tools');
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs shadow-md shadow-indigo-200 transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Launch Calculator for This Scenario</span>
            </button>
          </div>
        </div>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
