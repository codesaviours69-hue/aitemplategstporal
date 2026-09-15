import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Receipt,
  Plus,
  Search,
  CheckCircle2,
  Trash2,
  Edit2,
  DollarSign,
  Layers,
  UploadCloud,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';
import { Expense } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';
import { ImportPdfModal } from '../../components/modals/ImportPdfModal';

export const ExpensesView: React.FC = () => {
  const {
    currentBusinessExpenses,
    currentBusiness,
    addExpense,
    deleteExpense,
    showToast,
  } = useApp();

  const countryConfig = COUNTRY_TAX_CONFIGS[currentBusiness.country] || COUNTRY_TAX_CONFIGS['IN'];

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);

  // Form State
  const [vendor, setVendor] = useState('');
  const [vendorTaxNumber, setVendorTaxNumber] = useState('');
  const [category, setCategory] = useState('Software & Cloud SaaS');
  const [amount, setAmount] = useState<number>(500);
  const [taxRate, setTaxRate] = useState<number>(countryConfig.standardRate);
  const [isTaxDeductible, setIsTaxDeductible] = useState<boolean>(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const taxAmount = (amount * taxRate) / 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor.trim()) return;

    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      businessId: currentBusiness.id,
      vendor,
      vendorTaxNumber,
      category,
      amount,
      currency: currentBusiness.currency,
      taxRate,
      taxAmount,
      isTaxDeductible,
      date,
      notes,
    };

    addExpense(newExpense);
    showToast('Business expense recorded with ITC credit', 'success');
    setIsModalOpen(false);
  };

  const filteredExpenses = currentBusinessExpenses.filter((e) => {
    return (
      e.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.vendorTaxNumber && e.vendorTaxNumber.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const totalExpenseAmount = currentBusinessExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalInputTaxCredit = currentBusinessExpenses
    .filter((e) => e.isTaxDeductible)
    .reduce((sum, e) => sum + e.taxAmount, 0);

  return (
    <div id="expenses-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="expenses" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Expenses & Input Tax Credit (ITC)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Record operational expenses to claim statutory Input Tax Credit ({currentBusiness.taxType}) offsets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-indigo-600" />
            <span>Import Bill / Receipt PDF</span>
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Record New Expense</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Recorded Expenses</div>
          <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalExpenseAmount, currentBusiness.currency)}</div>
          <div className="text-xs text-slate-500">{currentBusinessExpenses.length} Total Vendor Bills</div>
        </div>

        <div className="bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200 shadow-xs space-y-1">
          <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
            Total Input Tax Credit (ITC) Eligible
          </div>
          <div className="text-2xl font-black text-emerald-700">
            +{formatCurrency(totalInputTaxCredit, currentBusiness.currency)}
          </div>
          <div className="text-xs text-emerald-800">
            Legally offsets against your output {currentBusiness.taxType} liability
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search vendor, category, tax ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          {filteredExpenses.length} Records
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Vendor</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Net Pre-Tax</th>
                <th className="p-3.5">Tax Paid</th>
                <th className="p-3.5">Gross Total</th>
                <th className="p-3.5">ITC Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5">
                    <div className="font-semibold text-slate-900">{exp.vendor}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{exp.vendorTaxNumber || 'No Tax ID'}</div>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    {exp.category}
                  </td>
                  <td className="p-3.5 text-slate-500">
                    {exp.date}
                  </td>
                  <td className="p-3.5 font-medium text-slate-700">
                    {formatCurrency(exp.amount, exp.currency)}
                  </td>
                  <td className="p-3.5 text-purple-700 font-semibold">
                    {formatCurrency(exp.taxAmount, exp.currency)} ({exp.taxRate}%)
                  </td>
                  <td className="p-3.5 font-bold text-slate-900">
                    {formatCurrency(exp.amount + exp.taxAmount, exp.currency)}
                  </td>
                  <td className="p-3.5">
                    {exp.isTaxDeductible ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Eligible ITC
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Non-claimable</span>
                    )}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setExpenseToDelete(exp)}
                      title="Delete Expense"
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredExpenses.length === 0 && (
          <div className="p-12 text-center text-slate-400 text-xs">
            No expenses recorded yet.
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={expenseToDelete !== null}
        title="Delete Expense Record"
        itemName={expenseToDelete ? `Expense from ${expenseToDelete.vendor}` : ''}
        itemDetails={
          expenseToDelete
            ? `Category: ${expenseToDelete.category} • Amount: ${formatCurrency(expenseToDelete.amount + expenseToDelete.taxAmount, expenseToDelete.currency)} • Date: ${expenseToDelete.date}`
            : undefined
        }
        onConfirm={() => {
          if (expenseToDelete) {
            deleteExpense(expenseToDelete.id);
            setExpenseToDelete(null);
          }
        }}
        onClose={() => setExpenseToDelete(null)}
        confirmButtonText="Delete Expense"
      />

      {/* Record Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Record Business Expense</h3>
              <p className="text-xs text-slate-500">Workspace: {currentBusiness.name}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Vendor / Supplier Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS Web Services / Google Cloud"
                  value={vendor}
                  onChange={(e) => setVendor(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Vendor Tax ID ({currentBusiness.taxType})</label>
                  <input
                    type="text"
                    placeholder="e.g. 27AADCB2230M1ZT"
                    value={vendorTaxNumber}
                    onChange={(e) => setVendorTaxNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold"
                  >
                    <option value="Software & Cloud SaaS">Software & Cloud SaaS</option>
                    <option value="Legal & Accounting Advisory">Legal & Accounting Advisory</option>
                    <option value="Office & Infrastructure">Office & Infrastructure</option>
                    <option value="Marketing & Advertising">Marketing & Advertising</option>
                    <option value="Travel & Logistics">Travel & Logistics</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Pre-Tax Base Amount ({currentBusiness.currency}) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expense Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tax Rate Paid ({currentBusiness.taxType})
                </label>
                <div className="flex gap-2">
                  {countryConfig.rates.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setTaxRate(r)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-colors ${
                        taxRate === r
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-900">Eligible for Input Tax Credit (ITC)</span>
                  <div className="text-slate-500 text-[11px]">Can offset against your output tax liability</div>
                </div>
                <input
                  type="checkbox"
                  checked={isTaxDeductible}
                  onChange={(e) => setIsTaxDeductible(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded-md border-slate-300 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md shadow-indigo-200"
                >
                  Record Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import PDF Modal */}
      <ImportPdfModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        defaultType="EXPENSE"
      />
    </div>
  );
};
