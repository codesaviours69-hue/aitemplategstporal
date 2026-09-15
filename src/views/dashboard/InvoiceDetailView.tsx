import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Printer,
  Download,
  Share2,
  CheckCircle2,
  DollarSign,
  Building2,
  User,
  ShieldCheck,
  FileText,
  CreditCard,
  QrCode,
  Loader2,
  Trash2,
  Edit3,
  Truck,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { InvoiceStatus } from '../../types';
import { generateInvoicePDF } from '../../utils/pdfGenerator';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';
import { PaymentLinkModal } from '../../components/modals/PaymentLinkModal';
import { EWayBillModal } from '../../components/modals/EWayBillModal';

export const InvoiceDetailView: React.FC = () => {
  const {
    selectedInvoiceId,
    currentBusinessInvoices,
    invoices,
    currentBusiness,
    setCurrentView,
    updateInvoice,
    deleteInvoice,
    showToast,
  } = useApp();

  const [isExportingPDF, setIsExportingPDF] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isPaymentQrOpen, setIsPaymentQrOpen] = useState<boolean>(false);
  const [isEWayBillOpen, setIsEWayBillOpen] = useState<boolean>(false);

  const invoice =
    currentBusinessInvoices.find((i) => i.id === selectedInvoiceId) ||
    invoices.find((i) => i.id === selectedInvoiceId) ||
    currentBusinessInvoices[0] ||
    invoices[0];

  if (!invoice) {
    return (
      <div className="p-12 text-center text-slate-500 max-w-xl mx-auto space-y-4">
        <p className="text-base font-semibold">Invoice not found or has been deleted.</p>
        <button
          onClick={() => setCurrentView('invoices')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-colors"
        >
          Return to Invoices
        </button>
      </div>
    );
  }

  const invoiceSubtotal =
    invoice.subTotal ??
    invoice.subtotal ??
    (invoice.items ? invoice.items.reduce((s, it) => s + it.unitPrice * it.quantity, 0) : 0);
  const invoiceTotalTax =
    invoice.totalTax ??
    invoice.taxTotal ??
    (invoice.items ? invoice.items.reduce((s, it) => s + (it.taxAmount || 0), 0) : 0);

  const formatCustomerAddress = (addr: any) => {
    if (!addr) return 'Client Registered Address';
    if (typeof addr === 'string') return addr;
    const parts = [addr.street, addr.city, addr.state, addr.postalCode, addr.country].filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : 'Client Registered Address';
  };

  const handleDownloadPDF = async () => {
    try {
      setIsExportingPDF(true);
      generateInvoicePDF(invoice, currentBusiness);
      showToast(`Invoice ${invoice.invoiceNumber} PDF downloaded`, 'success');
    } catch (err) {
      console.error('Failed to export invoice PDF:', err);
      showToast('Failed to generate PDF. Please try printing instead.', 'error');
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleMarkAsPaid = () => {
    updateInvoice(invoice.id, {
      status: 'PAID' as InvoiceStatus,
      amountPaid: invoice.grandTotal,
      balanceDue: 0,
    });
    showToast('Invoice marked as fully paid', 'success');
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = `Invoice #${invoice.invoiceNumber} - ${currentBusiness.name}`;
    const text = `View Tax Invoice #${invoice.invoiceNumber} from ${currentBusiness.name}`;

    if (navigator.share && navigator.canShare && navigator.canShare({ title, text, url })) {
      try {
        await navigator.share({ title, text, url });
        showToast('Invoice link shared successfully', 'success');
        return;
      } catch (err) {
        if ((err as any)?.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      showToast('Invoice link copied to clipboard!', 'success');
    } catch (e) {
      showToast(`Invoice URL: ${url}`, 'info');
    }
  };

  const handleDeleteConfirm = () => {
    deleteInvoice(invoice.id);
    setCurrentView('invoices');
  };

  return (
    <div id="invoice-detail-view" className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      {/* Top Action Bar (Hidden when printing) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5 print:hidden">
        <button
          onClick={() => setCurrentView('invoices')}
          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-indigo-600 transition-colors shrink-0 whitespace-nowrap cursor-pointer self-start md:self-auto"
        >
          <ArrowLeft className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Back to Invoices</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleDownloadPDF}
            disabled={isExportingPDF}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-200 flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
          >
            {isExportingPDF ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Export PDF</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Print</span>
          </button>

          <button
            onClick={() => setIsPaymentQrOpen(true)}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <QrCode className="w-4 h-4" />
            <span>Pay & QR</span>
          </button>

          <button
            onClick={() => setIsEWayBillOpen(true)}
            className="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Truck className="w-4 h-4" />
            <span>E-Way Bill</span>
          </button>

          {invoice.status !== 'PAID' && (
            <button
              onClick={handleMarkAsPaid}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Mark Paid</span>
            </button>
          )}

          <button
            onClick={handleShare}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Share2 className="w-4 h-4 text-slate-500" />
            <span>Share</span>
          </button>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            title="Delete Invoice"
            className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors cursor-pointer shrink-0 border border-rose-200/60"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Printable Invoice Document Sheet */}
      <div
        id="printable-invoice-document"
        className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-md print:shadow-none print:border-none print:p-0 space-y-8 text-slate-900"
      >
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-indigo-600 tracking-tight">
                {currentBusiness.name}
              </span>
            </div>
            <div className="text-xs text-slate-600 space-y-0.5">
              <p>{currentBusiness.address?.street || 'Principal Place of Business'}</p>
              <p>
                {currentBusiness.address?.city}
                {currentBusiness.address?.state ? `, ${currentBusiness.address.state}` : ''}{' '}
                {currentBusiness.address?.postalCode}
              </p>
              <p>{currentBusiness.address?.country}</p>
              <p className="font-mono pt-1 text-slate-800">
                <strong>{currentBusiness.taxType} Reg No:</strong>{' '}
                {currentBusiness.taxNumber || 'Unregistered Entity'}
              </p>
              {currentBusiness.email && <p>Email: {currentBusiness.email}</p>}
            </div>
          </div>

          <div className="text-left sm:text-right space-y-2">
            <div className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-md text-xs font-extrabold text-indigo-700 uppercase tracking-wider">
              {invoice.taxType || currentBusiness.taxType} TAX INVOICE
            </div>
            <div className="text-xl sm:text-2xl font-mono font-black text-slate-900">
              {invoice.invoiceNumber}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>
                <strong>Invoice Date:</strong> {invoice.issueDate}
              </div>
              <div>
                <strong>Payment Due Date:</strong> {invoice.dueDate}
              </div>
              <div>
                <strong>Status: </strong>
                <span
                  className={`font-bold uppercase ${
                    invoice.status === 'PAID'
                      ? 'text-emerald-700'
                      : invoice.status === 'OVERDUE'
                      ? 'text-rose-700'
                      : 'text-indigo-700'
                  }`}
                >
                  {invoice.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bill To & Statutory Declarations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-xs">
          <div className="space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
              Billed To Customer:
            </span>
            <div className="text-sm font-bold text-slate-900">{invoice.customerName}</div>
            <div className="text-slate-600 whitespace-pre-line">
              {formatCustomerAddress(invoice.customerAddress)}
            </div>
            {invoice.customerEmail && <div className="text-slate-600">{invoice.customerEmail}</div>}
            <div className="font-mono text-slate-800 pt-1">
              <strong>Customer {invoice.taxType || currentBusiness.taxType} ID:</strong>{' '}
              {invoice.customerTaxNumber || 'Consumer / Unregistered B2C'}
            </div>
          </div>

          <div className="space-y-2 border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
            <span className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
              Statutory Compliance Rules:
            </span>
            <div className="space-y-1 text-slate-700">
              <div>
                <strong>Tax Currency:</strong> {invoice.currency}
              </div>
              {invoice.currency !== currentBusiness.currency && invoice.exchangeRate && invoice.exchangeRate !== 1 && (
                <div className="text-indigo-700 font-medium">
                  <strong>Conversion Rate:</strong> 1 {invoice.currency} = {invoice.exchangeRate.toFixed(4)} {currentBusiness.currency}
                </div>
              )}
              <div>
                <strong>Reverse Charge:</strong>{' '}
                {invoice.isReverseCharge ? 'Yes (Tax Payable by Recipient)' : 'No'}
              </div>
              {invoice.isExportUnderLUT && (
                <div className="text-indigo-700 font-semibold">
                  * Export of Services under LUT without payment of Integrated Tax
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3 w-6/12">Item Description</th>
                <th className="p-3 w-2/12">HSN / SAC</th>
                <th className="p-3 w-1/12 text-center">Qty</th>
                <th className="p-3 w-2/12 text-right">Unit Price</th>
                <th className="p-3 w-1/12 text-center">Tax %</th>
                <th className="p-3 w-2/12 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoice.items && invoice.items.length > 0 ? (
                invoice.items.map((item, idx) => {
                  const lineTotal = item.lineTotal ?? item.total ?? item.quantity * item.unitPrice;
                  return (
                    <tr key={idx}>
                      <td className="p-3.5 font-medium text-slate-900">{item.description}</td>
                      <td className="p-3.5 font-mono text-slate-500">{item.hsnSacCode || '-'}</td>
                      <td className="p-3.5 text-center font-bold">{item.quantity}</td>
                      <td className="p-3.5 text-right font-medium text-slate-700">
                        {formatCurrency(item.unitPrice, invoice.currency)}
                      </td>
                      <td className="p-3.5 text-center font-semibold text-purple-700">
                        {item.taxRate}%
                      </td>
                      <td className="p-3.5 text-right font-bold text-slate-900">
                        {formatCurrency(lineTotal, invoice.currency)}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No line items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Calculation Totals Breakdown */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 pt-4 border-t border-slate-200">
          {/* Payment Instructions & Bank */}
          <div className="sm:w-1/2 space-y-3 text-xs">
            {currentBusiness.bankDetails && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Wire Transfer & Payment Details</span>
                </div>
                <div className="text-slate-600">Bank: {currentBusiness.bankDetails.bankName}</div>
                <div className="text-slate-600 font-mono">
                  Account Name: {currentBusiness.bankDetails.accountName}
                </div>
                <div className="text-slate-600 font-mono">
                  Account / IBAN: {currentBusiness.bankDetails.accountNumber}
                </div>
                {currentBusiness.bankDetails.ifscOrSwift && (
                  <div className="text-slate-600 font-mono">
                    SWIFT / IFSC: {currentBusiness.bankDetails.ifscOrSwift}
                  </div>
                )}
              </div>
            )}

            {invoice.notes && (
              <div>
                <span className="font-bold text-slate-700">Payment Notes:</span>
                <p className="text-slate-600 mt-0.5 whitespace-pre-line">{invoice.notes}</p>
              </div>
            )}
          </div>

          {/* Numerical Tally */}
          <div className="sm:w-5/12 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Taxable Subtotal:</span>
              <span className="font-bold text-slate-900">
                {formatCurrency(invoiceSubtotal, invoice.currency)}
              </span>
            </div>

            <div className="flex justify-between text-purple-700">
              <span>Total Statutory {invoice.taxType || currentBusiness.taxType}:</span>
              <span className="font-bold">
                {formatCurrency(invoiceTotalTax, invoice.currency)}
              </span>
            </div>

            {currentBusiness.country === 'IN' &&
              !invoice.isExportUnderLUT &&
              invoiceTotalTax > 0 && (
                <div className="p-2 bg-slate-50 rounded-lg space-y-1 text-[11px] text-slate-500">
                  <div className="flex justify-between">
                    <span>Central GST (CGST - 50%):</span>
                    <span>{formatCurrency(invoiceTotalTax / 2, invoice.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>State GST (SGST - 50%):</span>
                    <span>{formatCurrency(invoiceTotalTax / 2, invoice.currency)}</span>
                  </div>
                </div>
              )}

            {invoice.shippingFee ? (
              <div className="flex justify-between text-slate-600">
                <span>Shipping / Freight:</span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(invoice.shippingFee, invoice.currency)}
                </span>
              </div>
            ) : null}

            <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
              <span>Total Amount Payable:</span>
              <span className="text-indigo-600">
                {formatCurrency(invoice.grandTotal, invoice.currency)}
              </span>
            </div>

            {invoice.amountPaid > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Amount Paid:</span>
                <span>-{formatCurrency(invoice.amountPaid, invoice.currency)}</span>
              </div>
            )}

            {invoice.balanceDue > 0 && (
              <div className="flex justify-between text-amber-700 font-bold border-t border-slate-100 pt-1">
                <span>Balance Due:</span>
                <span>{formatCurrency(invoice.balanceDue, invoice.currency)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Terms & Footer */}
        {invoice.terms && (
          <div className="border-t border-slate-200 pt-4 text-[11px] text-slate-500 space-y-1">
            <span className="font-bold text-slate-700">Terms & Statutory Invoicing Conditions:</span>
            <p className="whitespace-pre-line leading-relaxed">{invoice.terms}</p>
          </div>
        )}

        <div className="text-center text-[10px] text-slate-400 pt-6 border-t border-slate-100 font-mono">
          Generated via AITemplate.in Compliance Engine • {invoice.taxType || currentBusiness.taxType} Standard Electronic Invoice
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Delete Tax Invoice"
        itemName={`Invoice #${invoice.invoiceNumber}`}
        itemDetails={`Customer: ${invoice.customerName} • Total: ${formatCurrency(invoice.grandTotal, invoice.currency)}`}
        onConfirm={handleDeleteConfirm}
        onClose={() => setIsDeleteModalOpen(false)}
        confirmButtonText="Delete Invoice"
      />

      {/* Dynamic Payment Gateways & QR Modal */}
      <PaymentLinkModal
        isOpen={isPaymentQrOpen}
        onClose={() => setIsPaymentQrOpen(false)}
        invoice={invoice}
      />

      {/* GST E-Way Bill & Dispatch Note Modal */}
      <EWayBillModal
        isOpen={isEWayBillOpen}
        onClose={() => setIsEWayBillOpen(false)}
        invoice={invoice}
      />
    </div>
  );
};

