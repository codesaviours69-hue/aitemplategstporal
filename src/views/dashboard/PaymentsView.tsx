import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  Search,
  CheckCircle2,
  Calendar,
  CreditCard,
  Download,
  Building2,
  FileText,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';

export const PaymentsView: React.FC = () => {
  const {
    currentBusinessInvoices,
    currentBusiness,
    setCurrentView,
    setSelectedInvoiceId,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  // Collect paid invoices as transaction records
  const paymentRecords = currentBusinessInvoices
    .filter((i) => i.amountPaid > 0)
    .map((i) => ({
      id: `pay-${i.id}`,
      invoiceId: i.id,
      invoiceNumber: i.invoiceNumber,
      customerName: i.customerName,
      date: i.issueDate,
      amount: i.amountPaid,
      currency: i.currency,
      method: 'Bank Wire / Electronic Transfer',
      status: 'COMPLETED',
    }));

  const filteredPayments = paymentRecords.filter((p) => {
    return (
      p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const totalCollected = paymentRecords.reduce((sum, p) => sum + p.amount, 0);

  const exportPaymentsCSV = () => {
    const headers = ['Transaction ID', 'Invoice #', 'Customer', 'Date', 'Amount', 'Currency', 'Method', 'Status'];
    const rows = paymentRecords.map((p) => [
      p.id,
      p.invoiceNumber,
      `"${p.customerName}"`,
      p.date,
      p.amount,
      p.currency,
      p.method,
      p.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Payments_Ledger_${currentBusiness.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="payments-ledger-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="invoices" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Payments & Collections Ledger
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Reconciliation history of customer payments, receipts, and bank credits.
          </p>
        </div>

        <button
          onClick={exportPaymentsCSV}
          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Payments CSV</span>
        </button>
      </div>

      {/* Metric Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Reconciled Collections</div>
          <div className="text-2xl font-black text-emerald-700 mt-1">
            {formatCurrency(totalCollected, currentBusiness.currency)}
          </div>
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
          <CreditCard className="w-6 h-6" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by customer or invoice #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          {filteredPayments.length} Reconciled Payments
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Invoice #</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Payment Date</th>
                <th className="p-3.5">Payment Method</th>
                <th className="p-3.5">Amount Paid</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((pay) => (
                <tr key={pay.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-indigo-600">
                    {pay.invoiceNumber}
                  </td>
                  <td className="p-3.5 font-semibold text-slate-900">
                    {pay.customerName}
                  </td>
                  <td className="p-3.5 text-slate-500">
                    {pay.date}
                  </td>
                  <td className="p-3.5 text-slate-600">
                    {pay.method}
                  </td>
                  <td className="p-3.5 font-bold text-emerald-700">
                    {formatCurrency(pay.amount, pay.currency)}
                  </td>
                  <td className="p-3.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" /> Reconciled
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => {
                        setSelectedInvoiceId(pay.invoiceId);
                        setCurrentView('invoice-detail');
                      }}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 rounded-lg font-medium transition-colors"
                    >
                      View Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="p-12 text-center text-slate-400 text-xs">
            No payments recorded yet.
          </div>
        )}
      </div>
    </div>
  );
};
