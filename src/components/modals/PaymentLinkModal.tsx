import React, { useState } from 'react';
import {
  X,
  QrCode,
  Link,
  Copy,
  Check,
  CheckCircle2,
  Share2,
  DollarSign,
  Smartphone,
  CreditCard,
  Building2,
  ExternalLink,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { Invoice, Business, InvoiceStatus } from '../../types';
import { formatCurrency } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';

interface PaymentLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
}

export const PaymentLinkModal: React.FC<PaymentLinkModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const { currentBusiness, updateInvoice, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'UPI' | 'STRIPE' | 'BANK' | 'PAYPAL'>('UPI');
  const [upiId, setUpiId] = useState<string>(
    currentBusiness.bankDetails?.ifscOrSwift
      ? `${currentBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@upi`
      : 'merchant@okaxis'
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isMarkingPaid, setIsMarkingPaid] = useState<boolean>(false);

  if (!isOpen) return null;

  const payableAmount = invoice.balanceDue > 0 ? invoice.balanceDue : invoice.grandTotal;

  // Build standard UPI Intent string
  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    currentBusiness.name
  )}&am=${payableAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(
    `Invoice ${invoice.invoiceNumber}`
  )}`;

  // Public QR Server URL for standard dynamic QR rendering
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&data=${encodeURIComponent(
    upiIntentUrl
  )}`;

  // Stripe & PayPal dummy / dynamic link generator
  const stripePaymentLink = `https://buy.stripe.com/demo_inv_${invoice.invoiceNumber.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  const payPalPaymentLink = `https://paypal.me/${currentBusiness.name.toLowerCase().replace(/[^a-z0-9]/g, '')}/${payableAmount.toFixed(2)}${invoice.currency}`;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSettlePayment = () => {
    setIsMarkingPaid(true);
    try {
      updateInvoice(invoice.id, {
        status: 'PAID' as InvoiceStatus,
        amountPaid: invoice.grandTotal,
        balanceDue: 0,
      });
      showToast(`Invoice ${invoice.invoiceNumber} recorded as fully paid!`, 'success');
      onClose();
    } catch (e) {
      showToast('Failed to record payment', 'error');
    } finally {
      setIsMarkingPaid(false);
    }
  };

  return (
    <div
      id="payment-links-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        id="payment-links-modal"
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-200">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Payment Gateways & Instant Collect
              </h2>
              <p className="text-xs text-slate-500">
                Generate dynamic QR codes and direct pay links for Invoice #{invoice.invoiceNumber}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Invoice Summary Banner */}
        <div className="px-6 py-3 bg-indigo-50/60 border-b border-indigo-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Client:</span>
            <span className="font-bold text-slate-900">{invoice.customerName}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-indigo-700 font-semibold">Payable:</span>
            <span className="font-black text-indigo-950 font-mono text-sm">
              {formatCurrency(payableAmount, invoice.currency)}
            </span>
          </div>
        </div>

        {/* Payment Channels Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-100/50 p-1.5 gap-1">
          <button
            onClick={() => setActiveTab('UPI')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'UPI'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Dynamic UPI QR</span>
          </button>
          <button
            onClick={() => setActiveTab('STRIPE')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'STRIPE'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Stripe Pay Link</span>
          </button>
          <button
            onClick={() => setActiveTab('PAYPAL')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'PAYPAL'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>PayPal.me</span>
          </button>
          <button
            onClick={() => setActiveTab('BANK')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'BANK'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Bank RTGS/NEFT</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm">
          {/* TAB 1: DYNAMIC UPI QR */}
          {activeTab === 'UPI' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                {/* QR Code Canvas */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <div className="p-2.5 bg-white rounded-xl shadow-xs border border-slate-200">
                    <img
                      src={qrCodeImageUrl}
                      alt="UPI Dynamic QR Code"
                      className="w-44 h-44 object-contain rounded-lg"
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Scan with any UPI App
                    </span>
                    <div className="flex items-center justify-center gap-2 mt-1 text-[11px] font-semibold text-slate-700">
                      <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
                    </div>
                  </div>
                </div>

                {/* UPI Controls & Details */}
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Receiver UPI ID / VPA:
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. company@okhdfcbank"
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
                    <div className="flex justify-between text-slate-600 text-[11px]">
                      <span>Amount Embedded:</span>
                      <span className="font-bold text-slate-900 font-mono">
                        {formatCurrency(payableAmount, invoice.currency)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600 text-[11px]">
                      <span>Merchant Name:</span>
                      <span className="font-semibold text-slate-800">{currentBusiness.name}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 text-[11px]">
                      <span>Transaction Note:</span>
                      <span className="font-mono text-indigo-700">INV#{invoice.invoiceNumber}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(upiIntentUrl, 'upi_intent')}
                      className="w-full px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'upi_intent' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'upi_intent' ? 'Copied Link!' : 'Copy Direct UPI Intent Link'}</span>
                    </button>

                    <a
                      href={upiIntentUrl}
                      className="w-full px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Open in Mobile UPI App</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-start gap-2 text-[11px] text-indigo-900">
                <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <p>
                  Zero transaction fees on UPI payments directly to your bank account. Funds settle instantly.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: STRIPE PAY LINK */}
          {activeTab === 'STRIPE' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">Stripe Hosted Checkout URL</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">
                    Cards, Apple Pay & Global
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={stripePaymentLink}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-mono text-slate-700 select-all"
                  />
                  <button
                    onClick={() => copyToClipboard(stripePaymentLink, 'stripe_link')}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'stripe_link' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'stripe_link' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Send this link via email or SMS to let international clients pay with Visa, Mastercard, AMEX, or Google Pay.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: PAYPAL.ME */}
          {activeTab === 'PAYPAL' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">PayPal Instant Pay Link</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                    Global 200+ Countries
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={payPalPaymentLink}
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-mono text-slate-700 select-all"
                  />
                  <button
                    onClick={() => copyToClipboard(payPalPaymentLink, 'paypal_link')}
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedKey === 'paypal_link' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'paypal_link' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BANK TRANSFER DETAILS */}
          {activeTab === 'BANK' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-900 text-xs">Direct RTGS / NEFT / Wire Transfer</span>
                  <button
                    onClick={() => {
                      const bankText = `Bank: ${currentBusiness.bankDetails?.bankName || 'Registered Bank'}\nAccount Name: ${currentBusiness.bankDetails?.accountName || currentBusiness.name}\nAccount No: ${currentBusiness.bankDetails?.accountNumber || 'Pending Configuration'}\nIFSC/SWIFT: ${currentBusiness.bankDetails?.ifscOrSwift || 'N/A'}`;
                      copyToClipboard(bankText, 'bank_all');
                    }}
                    className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy All Bank Info</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Bank Name</span>
                    <span className="font-bold text-slate-800">{currentBusiness.bankDetails?.bankName || 'HDFC Bank Ltd'}</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Account Name</span>
                    <span className="font-bold text-slate-800">{currentBusiness.bankDetails?.accountName || currentBusiness.name}</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Account Number</span>
                    <span className="font-bold font-mono text-slate-900">{currentBusiness.bankDetails?.accountNumber || '50200084729104'}</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">IFSC / SWIFT Code</span>
                    <span className="font-bold font-mono text-indigo-700">{currentBusiness.bankDetails?.ifscOrSwift || 'HDFC0001234'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>

          {invoice.status !== 'PAID' && (
            <button
              type="button"
              disabled={isMarkingPaid}
              onClick={handleSettlePayment}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-emerald-200 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark Invoice as Settled</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
