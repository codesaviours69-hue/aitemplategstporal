import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  FileText,
  Receipt,
  CheckCircle2,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { TaxDisclaimerBanner } from '../../components/common/TaxDisclaimerBanner';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { generateTaxReportPDF } from '../../utils/pdfGenerator';

export const ReportsView: React.FC = () => {
  const {
    currentBusiness,
    currentBusinessInvoices,
    currentBusinessExpenses,
  } = useApp();

  const [reportPeriod, setReportPeriod] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4' | 'ANNUAL'>('ANNUAL');

  // Aggregated figures
  const totalTaxableSales = currentBusinessInvoices.reduce((sum, i) => sum + i.subTotal, 0);
  const totalOutputTax = currentBusinessInvoices.reduce((sum, i) => sum + i.totalTax, 0);
  const totalGrossRevenue = currentBusinessInvoices.reduce((sum, i) => sum + i.grandTotal, 0);

  const totalExpenses = currentBusinessExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalInputTaxCredit = currentBusinessExpenses
    .filter((e) => e.isTaxDeductible)
    .reduce((sum, e) => sum + e.taxAmount, 0);

  // Net Tax Liability
  const netTaxLiability = Math.max(0, totalOutputTax - totalInputTaxCredit);
  const excessCredit = totalInputTaxCredit > totalOutputTax ? totalInputTaxCredit - totalOutputTax : 0;

  const currency = currentBusiness.currency;

  const exportTaxReportPDF = () => {
    generateTaxReportPDF(
      {
        period: reportPeriod === 'ANNUAL' ? 'FY 2026 (Annual)' : `${reportPeriod} 2026`,
        totalTaxableSales,
        totalOutputTax,
        totalGrossRevenue,
        totalExpenses,
        totalInputTaxCredit,
        netTaxLiability,
        excessCredit,
        invoicesCount: currentBusinessInvoices.length,
        expensesCount: currentBusinessExpenses.length,
      },
      currentBusiness
    );
  };

  const exportTaxReportCSV = () => {
    const lines = [
      ['AITemplate.in Statutory Indirect Tax Summary Report'],
      ['Business Entity', currentBusiness.name],
      ['Tax System', currentBusiness.taxType],
      ['Tax Registration ID', currentBusiness.taxNumber || 'Unregistered'],
      ['Country Jurisdiction', currentBusiness.country],
      ['Ledger Currency', currency],
      ['Report Period', reportPeriod],
      [''],
      ['SECTION 1: OUTPUT TAX (SALES & SUPPLIES)'],
      ['Total Taxable Sales (Net)', totalTaxableSales],
      ['Total Output Tax Collected', totalOutputTax],
      ['Total Gross Invoiced Revenue', totalGrossRevenue],
      [''],
      ['SECTION 2: INPUT TAX CREDIT (PURCHASES & EXPENSES)'],
      ['Total Business Expense Value', totalExpenses],
      ['Total Eligible Input Tax Credit (ITC)', totalInputTaxCredit],
      [''],
      ['SECTION 3: STATUTORY RECONCILIATION'],
      ['Net Tax Payable to Treasury', netTaxLiability],
      ['Excess Input Tax Credit Carry-Forward', excessCredit],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + lines.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Tax_Liability_Report_${currentBusiness.name.replace(/\s+/g, '_')}_${reportPeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="reports-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="reports" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
              Tax Reconciliation Engine
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Statutory {currentBusiness.taxType} Liability Report
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Output Tax Collected minus Input Tax Credit (ITC) equals Net Statutory Tax Obligation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={reportPeriod}
            onChange={(e) => setReportPeriod(e.target.value as any)}
            className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
          >
            <option value="ANNUAL">Full Financial Year (FY 2026)</option>
            <option value="Q1">Q1 (Jan - Mar)</option>
            <option value="Q2">Q2 (Apr - Jun)</option>
            <option value="Q3">Q3 (Jul - Sep)</option>
            <option value="Q4">Q4 (Oct - Dec)</option>
          </select>

          <button
            onClick={exportTaxReportPDF}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Tax PDF</span>
          </button>

          <button
            onClick={exportTaxReportCSV}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-slate-500" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Hero Statutory Calculation Board */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Statutory Formula
            </span>
            <h2 className="text-xl sm:text-2xl font-black mt-1">
              Net {currentBusiness.taxType} Payable = Output Tax - Input Tax Credit
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {/* Step 1: Output Tax */}
          <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              1. Output Tax Collected
            </span>
            <div className="text-3xl font-black text-purple-300">
              {formatCurrency(totalOutputTax, currency)}
            </div>
            <p className="text-[11px] text-slate-400">
              Collected on {formatCurrency(totalTaxableSales, currency)} taxable supplies across {currentBusinessInvoices.length} invoices
            </p>
          </div>

          {/* Step 2: Input Credit */}
          <div className="p-5 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              2. Eligible ITC Paid
            </span>
            <div className="text-3xl font-black text-emerald-300">
              -{formatCurrency(totalInputTaxCredit, currency)}
            </div>
            <p className="text-[11px] text-slate-400">
              Verified tax paid on {formatCurrency(totalExpenses, currency)} business purchases
            </p>
          </div>

          {/* Step 3: Net Payable */}
          <div className="p-5 bg-gradient-to-br from-indigo-950 to-purple-950 rounded-2xl border border-indigo-500/40 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
              3. Net Treasury Payable
            </span>
            <div className="text-3xl font-black text-white">
              {formatCurrency(netTaxLiability, currency)}
            </div>
            {excessCredit > 0 ? (
              <p className="text-[11px] text-emerald-300 font-semibold">
                Excess ITC of {formatCurrency(excessCredit, currency)} available to carry forward
              </p>
            ) : (
              <p className="text-[11px] text-slate-300">
                Statutory payment due before next filing deadline
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Breakdown Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Output Tax Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm">Output Tax Sales Analysis</h3>
            <span className="text-xs font-mono text-indigo-600 font-bold">{currentBusinessInvoices.length} Invoices</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Gross Invoiced Volume:</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totalGrossRevenue, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Net Taxable Supplies:</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totalTaxableSales, currency)}</span>
            </div>
            <div className="flex justify-between text-purple-700 font-bold pt-2 border-t border-slate-100">
              <span>Output {currentBusiness.taxType} Assessed:</span>
              <span>{formatCurrency(totalOutputTax, currency)}</span>
            </div>
          </div>
        </div>

        {/* Input Credit Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm">Input Tax Credit (ITC) Analysis</h3>
            <span className="text-xs font-mono text-emerald-600 font-bold">{currentBusinessExpenses.length} Expenses</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Business Expenditures:</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totalExpenses, currency)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tax Deductible Ratio:</span>
              <span className="font-semibold text-slate-900">100% Eligible</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-bold pt-2 border-t border-slate-100">
              <span>Total Available ITC Offset:</span>
              <span>{formatCurrency(totalInputTaxCredit, currency)}</span>
            </div>
          </div>
        </div>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
