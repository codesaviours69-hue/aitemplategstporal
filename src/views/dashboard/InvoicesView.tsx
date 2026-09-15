import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Eye,
  Trash2,
  Copy,
  DollarSign,
  Printer,
  ExternalLink,
  X,
  ArrowUpRight,
  ShieldAlert,
  CheckSquare,
  Square,
  Layers,
  ChevronDown,
  UploadCloud,
  FileCheck,
  QrCode,
  Truck,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { InvoiceStatus, Invoice } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { generateInvoicePDF } from '../../utils/pdfGenerator';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';
import { ImportPdfModal } from '../../components/modals/ImportPdfModal';
import { PaymentLinkModal } from '../../components/modals/PaymentLinkModal';
import { EWayBillModal } from '../../components/modals/EWayBillModal';

type FilterTab = 'ALL' | 'PAID' | 'UNPAID' | 'OVERDUE' | 'DRAFT';

export const InvoicesView: React.FC = () => {
  const {
    currentBusinessInvoices,
    currentBusiness,
    setCurrentView,
    setSelectedInvoiceId,
    deleteInvoice,
    updateInvoice,
    addInvoice,
    bulkDeleteInvoices,
    bulkUpdateInvoiceStatus,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterTab>('ALL');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Bulk Selection State
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<string[]>([]);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Delete Confirmation Modal State
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice | null>(null);

  // Payment Recording Modal State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] = useState<Invoice | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'BANK_TRANSFER' | 'CREDIT_CARD' | 'UPI' | 'CASH'>('BANK_TRANSFER');

  // Dynamic QR & Gateway Modal State
  const [selectedInvoiceForQr, setSelectedInvoiceForQr] = useState<Invoice | null>(null);

  // E-Way Bill Modal State
  const [selectedInvoiceForEway, setSelectedInvoiceForEway] = useState<Invoice | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const isInvoicePaid = (inv: Invoice) => inv.status === 'PAID' || inv.balanceDue === 0;
  const isInvoiceOverdue = (inv: Invoice) =>
    (inv.status === 'OVERDUE' || (inv.balanceDue > 0 && inv.dueDate < todayStr)) && inv.status !== 'DRAFT';
  const isInvoiceUnpaid = (inv: Invoice) => !isInvoicePaid(inv) && inv.status !== 'CANCELLED';

  const paidInvoices = currentBusinessInvoices.filter(isInvoicePaid);
  const unpaidInvoices = currentBusinessInvoices.filter(isInvoiceUnpaid);
  const overdueInvoices = currentBusinessInvoices.filter(isInvoiceOverdue);
  const draftInvoices = currentBusinessInvoices.filter((i) => i.status === 'DRAFT');

  const totalInvoiced = currentBusinessInvoices.reduce((sum, i) => sum + i.grandTotal, 0);
  const totalPaidAmount = currentBusinessInvoices.reduce((sum, i) => sum + (i.amountPaid || 0), 0);
  const totalUnpaidAmount = unpaidInvoices.reduce((sum, i) => sum + (i.balanceDue || 0), 0);
  const totalOverdueAmount = overdueInvoices.reduce((sum, i) => sum + (i.balanceDue || 0), 0);

  const currency = currentBusiness.currency;

  const filteredInvoices = currentBusinessInvoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inv.notes && inv.notes.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (statusFilter === 'ALL') return true;
    if (statusFilter === 'PAID') return isInvoicePaid(inv);
    if (statusFilter === 'UNPAID') return isInvoiceUnpaid(inv);
    if (statusFilter === 'OVERDUE') return isInvoiceOverdue(inv);
    if (statusFilter === 'DRAFT') return inv.status === 'DRAFT';

    return inv.status === statusFilter;
  });

  const filteredTotal = filteredInvoices.reduce((sum, i) => sum + i.grandTotal, 0);
  const filteredBalanceDue = filteredInvoices.reduce((sum, i) => sum + (i.balanceDue || 0), 0);

  // Bulk actions calculations
  const selectedInvoices = currentBusinessInvoices.filter((inv) => selectedInvoiceIds.includes(inv.id));
  const selectedTotalAmount = selectedInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
  const isAllFilteredSelected = filteredInvoices.length > 0 && filteredInvoices.every((inv) => selectedInvoiceIds.includes(inv.id));
  const isSomeFilteredSelected = filteredInvoices.some((inv) => selectedInvoiceIds.includes(inv.id)) && !isAllFilteredSelected;

  const handleToggleSelectAll = () => {
    if (isAllFilteredSelected) {
      // Deselect filtered
      const filteredIds = new Set(filteredInvoices.map((inv) => inv.id));
      setSelectedInvoiceIds((prev) => prev.filter((id) => !filteredIds.has(id)));
    } else {
      // Select all filtered
      const filteredIds = filteredInvoices.map((inv) => inv.id);
      setSelectedInvoiceIds((prev) => Array.from(new Set([...prev, ...filteredIds])));
    }
  };

  const handleToggleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedInvoiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkStatusChange = (status: InvoiceStatus) => {
    if (selectedInvoiceIds.length === 0) return;
    bulkUpdateInvoiceStatus(selectedInvoiceIds, status);
  };

  const handleBulkExportPDF = () => {
    if (selectedInvoices.length === 0) return;
    try {
      selectedInvoices.forEach((inv, index) => {
        setTimeout(() => {
          generateInvoicePDF(inv, currentBusiness);
        }, index * 250);
      });
      showToast(`Exporting ${selectedInvoices.length} invoices as PDF...`, 'success');
    } catch (e) {
      showToast('Failed to export bulk invoices', 'error');
    }
  };

  const handleConfirmBulkDelete = () => {
    if (selectedInvoiceIds.length === 0) return;
    bulkDeleteInvoices(selectedInvoiceIds);
    setSelectedInvoiceIds([]);
    setIsBulkDeleteModalOpen(false);
  };

  const handleViewInvoice = (invId: string) => {
    setSelectedInvoiceId(invId);
    setCurrentView('invoice-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDuplicate = (inv: Invoice) => {
    const newInvoice: Invoice = {
      ...inv,
      id: `inv-${Date.now()}`,
      invoiceNumber: `${currentBusiness.invoiceSettings?.prefix || 'INV-'}${Math.floor(1000 + Math.random() * 9000)}`,
      issueDate: new Date().toISOString().split('T')[0],
      status: 'DRAFT' as InvoiceStatus,
      amountPaid: 0,
      balanceDue: inv.grandTotal,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addInvoice(newInvoice);
    showToast(`Duplicated as ${newInvoice.invoiceNumber}`, 'success');
  };

  const handleOpenPayment = (inv: Invoice) => {
    setSelectedInvoiceForPayment(inv);
    setPaymentAmount(inv.balanceDue);
    setIsPaymentModalOpen(true);
  };

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoiceForPayment) return;

    const newAmountPaid = (selectedInvoiceForPayment.amountPaid || 0) + paymentAmount;
    const newBalanceDue = Math.max(0, selectedInvoiceForPayment.grandTotal - newAmountPaid);
    const newStatus: InvoiceStatus = newBalanceDue === 0 ? 'PAID' : 'SENT';

    updateInvoice(selectedInvoiceForPayment.id, {
      amountPaid: newAmountPaid,
      balanceDue: newBalanceDue,
      status: newStatus,
    });

    setIsPaymentModalOpen(false);
    showToast(`Payment of ${formatCurrency(paymentAmount, selectedInvoiceForPayment.currency)} recorded`, 'success');
  };

  const handleConfirmDelete = () => {
    if (!invoiceToDelete) return;
    deleteInvoice(invoiceToDelete.id);
    setInvoiceToDelete(null);
  };

  const filterOptions: { id: FilterTab; label: string; count: number; color: string; icon: any }[] = [
    { id: 'ALL', label: 'All Invoices', count: currentBusinessInvoices.length, color: 'indigo', icon: FileText },
    { id: 'PAID', label: 'Paid', count: paidInvoices.length, color: 'emerald', icon: CheckCircle2 },
    { id: 'UNPAID', label: 'Unpaid', count: unpaidInvoices.length, color: 'amber', icon: Clock },
    { id: 'OVERDUE', label: 'Overdue', count: overdueInvoices.length, color: 'rose', icon: AlertCircle },
    { id: 'DRAFT', label: 'Drafts', count: draftInvoices.length, color: 'slate', icon: FileText },
  ];

  return (
    <div id="invoices-management-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="invoices" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tax Invoices & Billing
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage cash flow, monitor payment statuses, and generate statutory {currentBusiness.taxType} invoices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-indigo-600" />
            <span>Import PDF / Bill</span>
          </button>

          <button
            onClick={() => setCurrentView('invoice-new')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Invoice</span>
          </button>
        </div>
      </div>

      {/* Cash Flow Summary Cards - Clickable to filter */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Invoiced */}
        <button
          onClick={() => setStatusFilter('ALL')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'ALL'
              ? 'bg-indigo-50/50 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Invoiced</span>
            <FileText className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1.5 font-mono">
            {formatCurrency(totalInvoiced, currency)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 font-medium">
            <span>{currentBusinessInvoices.length} invoices generated</span>
          </div>
        </button>

        {/* Paid / Collected */}
        <button
          onClick={() => setStatusFilter('PAID')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'PAID'
              ? 'bg-emerald-50/50 border-emerald-300 ring-2 ring-emerald-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Paid / Collected</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-emerald-700 mt-1.5 font-mono">
            {formatCurrency(totalPaidAmount, currency)}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1 font-medium">
            {paidInvoices.length} settled ({totalInvoiced > 0 ? Math.round((totalPaidAmount / totalInvoiced) * 100) : 0}% collected)
          </div>
        </button>

        {/* Unpaid / Pending */}
        <button
          onClick={() => setStatusFilter('UNPAID')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'UNPAID'
              ? 'bg-amber-50/50 border-amber-300 ring-2 ring-amber-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-amber-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Unpaid / Pending</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-amber-600 mt-1.5 font-mono">
            {formatCurrency(totalUnpaidAmount, currency)}
          </div>
          <div className="text-[11px] text-amber-600 mt-1 font-medium">
            {unpaidInvoices.length} awaiting payment
          </div>
        </button>

        {/* Overdue */}
        <button
          onClick={() => setStatusFilter('OVERDUE')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            statusFilter === 'OVERDUE'
              ? 'bg-rose-50/50 border-rose-300 ring-2 ring-rose-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-rose-200 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">Overdue</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-rose-600 mt-1.5 font-mono">
            {formatCurrency(totalOverdueAmount, currency)}
          </div>
          <div className="text-[11px] text-rose-600 mt-1 font-medium">
            {overdueInvoices.length} past due date
          </div>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-3 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
            {filterOptions.map((opt) => {
              const Icon = opt.icon;
              const isActive = statusFilter === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => setStatusFilter(opt.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? opt.id === 'PAID'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : opt.id === 'UNPAID'
                        ? 'bg-amber-600 text-white shadow-xs'
                        : opt.id === 'OVERDUE'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{opt.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            <input
              type="text"
              placeholder="Search invoice #, customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Active Filter Summary Bar */}
        {(statusFilter !== 'ALL' || searchQuery) && (
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100 gap-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">
                Showing <strong className="text-slate-900">{filteredInvoices.length}</strong> {statusFilter !== 'ALL' ? statusFilter.toLowerCase() : ''} invoice{filteredInvoices.length !== 1 ? 's' : ''}
              </span>
              {searchQuery && (
                <span className="text-slate-400">
                  matching &quot;{searchQuery}&quot;
                </span>
              )}
              <span className="text-slate-400">•</span>
              <span className="text-slate-700">
                Total: <strong className="font-mono text-slate-900">{formatCurrency(filteredTotal, currency)}</strong>
              </span>
              {filteredBalanceDue > 0 && (
                <>
                  <span className="text-slate-400">•</span>
                  <span className="text-amber-700 font-medium">
                    Outstanding Due: <strong className="font-mono">{formatCurrency(filteredBalanceDue, currency)}</strong>
                  </span>
                </>
              )}
            </div>

            <button
              onClick={() => {
                setStatusFilter('ALL');
                setSearchQuery('');
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Bulk Action Toolbar */}
      {selectedInvoiceIds.length > 0 && (
        <div className="bg-slate-900 text-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold flex items-center gap-2">
                <span>{selectedInvoiceIds.length} invoice{selectedInvoiceIds.length !== 1 ? 's' : ''} selected</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 font-mono">
                  Total: {formatCurrency(selectedTotalAmount, currency)}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Perform batch status updates or bulk deletion across all chosen invoices.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Status Changers */}
            <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 px-2 font-medium hidden sm:inline">Set Status:</span>
              <button
                onClick={() => handleBulkStatusChange('PAID')}
                className="px-2.5 py-1 text-xs font-semibold text-emerald-400 hover:bg-emerald-950/50 rounded-lg transition-colors cursor-pointer"
                title="Mark all selected as Paid"
              >
                Mark Paid
              </button>
              <button
                onClick={() => handleBulkStatusChange('SENT')}
                className="px-2.5 py-1 text-xs font-semibold text-blue-400 hover:bg-blue-950/50 rounded-lg transition-colors cursor-pointer"
                title="Mark all selected as Sent / Awaiting Payment"
              >
                Mark Sent
              </button>
              <button
                onClick={() => handleBulkStatusChange('DRAFT')}
                className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
                title="Mark all selected as Draft"
              >
                Mark Draft
              </button>
              <button
                onClick={() => handleBulkStatusChange('CANCELLED')}
                className="px-2.5 py-1 text-xs font-semibold text-rose-400 hover:bg-rose-950/50 rounded-lg transition-colors cursor-pointer"
                title="Mark all selected as Cancelled"
              >
                Cancel
              </button>
            </div>

            {/* Bulk Export PDF */}
            <button
              onClick={handleBulkExportPDF}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-950/50 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF ({selectedInvoiceIds.length})</span>
            </button>

            {/* Bulk Delete */}
            <button
              onClick={() => setIsBulkDeleteModalOpen(true)}
              className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-rose-950/50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete ({selectedInvoiceIds.length})</span>
            </button>

            {/* Deselect All */}
            <button
              onClick={() => setSelectedInvoiceIds([])}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition-colors cursor-pointer"
            >
              Deselect All
            </button>
          </div>
        </div>
      )}

      {/* Invoice Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5 w-10">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={isAllFilteredSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = isSomeFilteredSelected;
                      }}
                      onChange={handleToggleSelectAll}
                      className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500 cursor-pointer"
                      title={isAllFilteredSelected ? 'Deselect all' : 'Select all matching invoices'}
                    />
                  </div>
                </th>
                <th className="p-3.5">Invoice Number</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Dates</th>
                <th className="p-3.5">Taxable Base</th>
                <th className="p-3.5">Tax Amount</th>
                <th className="p-3.5">Grand Total</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.map((inv) => {
                const taxableBase = inv.subTotal ?? inv.subtotal ?? (inv.items ? inv.items.reduce((s, it) => s + (it.unitPrice * it.quantity), 0) : 0);
                const taxAmount = inv.totalTax ?? inv.taxTotal ?? (inv.items ? inv.items.reduce((s, it) => s + (it.taxAmount || 0), 0) : 0);
                const isOverdue = isInvoiceOverdue(inv);
                const isSelected = selectedInvoiceIds.includes(inv.id);

                return (
                  <tr
                    key={inv.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-indigo-50/60 hover:bg-indigo-50'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="p-3.5 w-10" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => handleToggleSelectOne(inv.id, e as any)}
                          className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500 cursor-pointer"
                        />
                      </div>
                    </td>
                    <td className="p-3.5 font-mono font-bold">
                      <button
                        onClick={() => handleViewInvoice(inv.id)}
                        className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-mono font-bold cursor-pointer text-left"
                        title="Click to view full invoice"
                      >
                        <span>{inv.invoiceNumber}</span>
                        <ExternalLink className="w-3 h-3 opacity-60 inline" />
                      </button>
                    </td>
                    <td className="p-3.5">
                      <div className="font-semibold text-slate-900">{inv.customerName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{inv.customerTaxNumber || 'No Tax ID'}</div>
                    </td>
                    <td className="p-3.5 text-slate-500">
                      <div>Issued: {inv.issueDate}</div>
                      <div className={`text-[11px] ${isOverdue ? 'text-rose-600 font-bold' : 'text-slate-400'}`}>
                        Due: {inv.dueDate} {isOverdue && '(Past Due)'}
                      </div>
                    </td>
                    <td className="p-3.5 font-medium text-slate-700 font-mono">
                      {formatCurrency(taxableBase, inv.currency)}
                    </td>
                    <td className="p-3.5 text-purple-700 font-semibold font-mono">
                      {formatCurrency(taxAmount, inv.currency)}
                    </td>
                    <td className="p-3.5 font-bold text-slate-900">
                      <div className="font-mono">{formatCurrency(inv.grandTotal, inv.currency)}</div>
                      {inv.balanceDue > 0 && (
                        <div className="text-[10px] text-amber-600 font-normal font-mono">
                          Due: {formatCurrency(inv.balanceDue, inv.currency)}
                        </div>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                          inv.status === 'PAID' || inv.balanceDue === 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : isOverdue
                            ? 'bg-rose-100 text-rose-800'
                            : inv.status === 'SENT'
                            ? 'bg-blue-100 text-blue-800'
                            : inv.status === 'PARTIALLY_PAID'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {inv.status === 'PAID' || inv.balanceDue === 0
                          ? 'PAID'
                          : isOverdue
                          ? 'OVERDUE'
                          : inv.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => {
                          try {
                            generateInvoicePDF(inv, currentBusiness);
                            showToast(`Invoice ${inv.invoiceNumber} PDF downloaded`, 'success');
                          } catch (e) {
                            showToast('Failed to export PDF', 'error');
                          }
                        }}
                        title="Download PDF"
                        className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg transition-colors inline-block cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleViewInvoice(inv.id)}
                        title="View Invoice Sheet"
                        className="p-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors text-slate-600 inline-block cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setSelectedInvoiceForQr(inv)}
                        title="Instant Payment Gateways & QR"
                        className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-colors inline-block cursor-pointer"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setSelectedInvoiceForEway(inv)}
                        title="Generate GST E-Way Bill & Dispatch Slip"
                        className="p-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition-colors inline-block cursor-pointer"
                      >
                        <Truck className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDuplicate(inv)}
                        title="Duplicate Invoice"
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-slate-600 inline-block cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {inv.status !== 'PAID' && inv.balanceDue > 0 && (
                        <button
                          onClick={() => handleOpenPayment(inv)}
                          title="Record Payment"
                          className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors inline-block cursor-pointer"
                        >
                          <DollarSign className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => setInvoiceToDelete(inv)}
                        title="Delete Invoice"
                        className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors inline-block cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredInvoices.length === 0 && (
          <div className="p-12 text-center text-slate-500 space-y-2">
            <p className="font-semibold text-sm text-slate-700">No invoices match your selected filter.</p>
            <p className="text-xs text-slate-400">
              {statusFilter !== 'ALL'
                ? `You currently have 0 invoices in the "${statusFilter.toLowerCase()}" category.`
                : 'Try adjusting your search query or creating a new invoice.'}
            </p>
            <button
              onClick={() => {
                setStatusFilter('ALL');
                setSearchQuery('');
              }}
              className="mt-2 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            >
              Show All Invoices
            </button>
          </div>
        )}
      </div>

      {/* Delete Single Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={invoiceToDelete !== null}
        title="Delete Tax Invoice"
        itemName={invoiceToDelete ? `Invoice #${invoiceToDelete.invoiceNumber}` : ''}
        itemDetails={
          invoiceToDelete
            ? `Customer: ${invoiceToDelete.customerName} • Total: ${formatCurrency(invoiceToDelete.grandTotal, invoiceToDelete.currency)}`
            : undefined
        }
        onConfirm={handleConfirmDelete}
        onClose={() => setInvoiceToDelete(null)}
        confirmButtonText="Delete Invoice"
      />

      {/* Bulk Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isBulkDeleteModalOpen}
        title={`Delete ${selectedInvoiceIds.length} Tax Invoices`}
        itemName={`${selectedInvoiceIds.length} Selected Invoices`}
        itemDetails={`This will permanently remove ${selectedInvoiceIds.length} selected invoice records with a cumulative value of ${formatCurrency(selectedTotalAmount, currency)}.`}
        onConfirm={handleConfirmBulkDelete}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        confirmButtonText={`Delete ${selectedInvoiceIds.length} Invoices`}
      />

      {/* Payment Recording Modal */}
      {isPaymentModalOpen && selectedInvoiceForPayment && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                Record Payment for {selectedInvoiceForPayment.invoiceNumber}
              </h3>
              <p className="text-xs text-slate-500">
                Customer: {selectedInvoiceForPayment.customerName}
              </p>
            </div>

            <form onSubmit={handleSavePayment} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Payment Amount ({selectedInvoiceForPayment.currency})
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  max={selectedInvoiceForPayment.balanceDue}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900"
                />
                <div className="text-[11px] text-slate-400 mt-1">
                  Current Balance Due: {formatCurrency(selectedInvoiceForPayment.balanceDue, selectedInvoiceForPayment.currency)}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                >
                  <option value="BANK_TRANSFER">Bank Wire Transfer</option>
                  <option value="CREDIT_CARD">Credit / Debit Card</option>
                  <option value="UPI">UPI / Digital Wallet</option>
                  <option value="CASH">Cash / Cheque</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-200 cursor-pointer"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import PDF / Document Modal */}
      <ImportPdfModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        defaultType="INVOICE"
      />

      {/* Dynamic Payment Gateways & UPI QR Modal */}
      {selectedInvoiceForQr && (
        <PaymentLinkModal
          isOpen={!!selectedInvoiceForQr}
          onClose={() => setSelectedInvoiceForQr(null)}
          invoice={selectedInvoiceForQr}
        />
      )}

      {/* GST E-Way Bill & Dispatch Note Modal */}
      {selectedInvoiceForEway && (
        <EWayBillModal
          isOpen={!!selectedInvoiceForEway}
          onClose={() => setSelectedInvoiceForEway(null)}
          invoice={selectedInvoiceForEway}
        />
      )}
    </div>
  );
};

