import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  TrendingUp,
  FileText,
  Receipt,
  Users,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  BarChart3,
  Building2,
  Calculator,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { TaxDisclaimerBanner } from '../../components/common/TaxDisclaimerBanner';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';

export const DashboardOverview: React.FC = () => {
  const {
    currentBusiness,
    currentBusinessInvoices,
    currentBusinessExpenses,
    currentBusinessCustomers,
    setCurrentView,
    setSelectedInvoiceId,
  } = useApp();

  // Metrics calculation
  const totalInvoicedRevenue = currentBusinessInvoices.reduce((sum, i) => sum + i.grandTotal, 0);
  const totalPaidRevenue = currentBusinessInvoices.reduce((sum, i) => sum + i.amountPaid, 0);
  const totalOutstanding = currentBusinessInvoices.reduce((sum, i) => sum + i.balanceDue, 0);
  const totalOutputTax = currentBusinessInvoices.reduce((sum, i) => sum + i.totalTax, 0);

  const totalExpenses = currentBusinessExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalInputTaxCredit = currentBusinessExpenses
    .filter((e) => e.isTaxDeductible)
    .reduce((sum, e) => sum + e.taxAmount, 0);

  // Net Tax Liability = Output Tax - Input Tax Credit
  const netTaxLiability = Math.max(0, totalOutputTax - totalInputTaxCredit);
  const netProfit = totalInvoicedRevenue - totalOutputTax - totalExpenses;

  const currency = currentBusiness.currency;

  return (
    <div id="dashboard-overview" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="dashboard" />

      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
              {currentBusiness.country} • {currentBusiness.taxType} Workspace
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            {currentBusiness.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-mono mt-0.5">
            {currentBusiness.taxType} ID: <strong>{currentBusiness.taxNumber || 'Unregistered'}</strong> • Default Ledger: <strong>{currency}</strong>
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setCurrentView('tools')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <span>Tax Calculators</span>
          </button>
          <button
            onClick={() => setCurrentView('invoice-new')}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Tax Invoice</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Invoiced Revenue */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Gross Invoiced Sales
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {formatCurrency(totalInvoicedRevenue, currency)}
          </div>
          <div className="text-xs text-slate-500 flex items-center justify-between">
            <span>Collected: {formatCurrency(totalPaidRevenue, currency)}</span>
            <span className="text-amber-600 font-semibold">Due: {formatCurrency(totalOutstanding, currency)}</span>
          </div>
        </div>

        {/* Output Tax Collected */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Output Tax (Collected)
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-700">
            {formatCurrency(totalOutputTax, currency)}
          </div>
          <div className="text-xs text-slate-500">
            Applicable {currentBusiness.taxType} across {currentBusinessInvoices.length} invoices
          </div>
        </div>

        {/* Input Tax Credit (ITC) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Input Tax Credit (ITC)
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {formatCurrency(totalInputTaxCredit, currency)}
          </div>
          <div className="text-xs text-slate-500">
            Eligible offset from {currentBusinessExpenses.length} expense records
          </div>
        </div>

        {/* Net Tax Liability */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Net Tax Liability
            </span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-md border border-indigo-500/30">
              Statutory
            </span>
          </div>
          <div className="text-2xl font-black text-white">
            {formatCurrency(netTaxLiability, currency)}
          </div>
          <div className="text-xs text-slate-300">
            Formula: Output Tax ({formatCurrency(totalOutputTax, currency)}) - ITC ({formatCurrency(totalInputTaxCredit, currency)})
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Invoices & Expenses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Invoices Table (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Recent Business Invoices</h3>
              <p className="text-xs text-slate-500">Real-time status, tax breakdown & customer ledgers</p>
            </div>
            <button
              onClick={() => setCurrentView('invoices')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Invoice #</th>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Issue Date</th>
                  <th className="p-3.5">Grand Total</th>
                  <th className="p-3.5">Tax Component</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentBusinessInvoices.slice(0, 5).map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-indigo-600">
                      {inv.invoiceNumber}
                    </td>
                    <td className="p-3.5 font-medium text-slate-900">
                      {inv.customerName}
                    </td>
                    <td className="p-3.5 text-slate-500">
                      {inv.issueDate}
                    </td>
                    <td className="p-3.5 font-bold text-slate-900">
                      {formatCurrency(inv.grandTotal, inv.currency)}
                    </td>
                    <td className="p-3.5 text-purple-700 font-medium">
                      {formatCurrency(inv.totalTax, inv.currency)}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          inv.status === 'PAID'
                            ? 'bg-emerald-100 text-emerald-800'
                            : inv.status === 'SENT'
                            ? 'bg-blue-100 text-blue-800'
                            : inv.status === 'OVERDUE'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => {
                          setSelectedInvoiceId(inv.id);
                          setCurrentView('invoice-detail');
                        }}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-lg font-medium transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expenses & Input Credit (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-sm">Recent Business Expenses</h3>
              <button
                onClick={() => setCurrentView('expenses')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {currentBusinessExpenses.slice(0, 4).map((exp) => (
                <div key={exp.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{exp.vendor}</div>
                    <div className="text-[11px] text-slate-500">{exp.category} • {exp.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-900">{formatCurrency(exp.amount, exp.currency)}</div>
                    {exp.isTaxDeductible && (
                      <div className="text-[10px] text-emerald-700 font-medium">ITC: +{formatCurrency(exp.taxAmount, exp.currency)}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-slate-900 text-white rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-4 h-4 text-indigo-400" />
              <span>Statutory Tax Tools</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Verify statutory rates, HSN/SAC codes, reverse charge exemptions, or export tax declarations.
            </p>
            <button
              onClick={() => setCurrentView('tools')}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors"
            >
              Open 9 Tax Calculators
            </button>
          </div>
        </div>
      </div>

      <TaxDisclaimerBanner compact />
    </div>
  );
};
