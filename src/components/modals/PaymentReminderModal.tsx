import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  Mail,
  Send,
  Copy,
  Check,
  Calendar,
  AlertTriangle,
  Clock,
  FileText,
  Phone,
  Share2,
} from 'lucide-react';
import { Invoice, Business } from '../../types';
import { formatCurrency } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';

interface PaymentReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
}

type ReminderTone = 'FRIENDLY' | 'DUE_TODAY' | 'OVERDUE' | 'FINAL_NOTICE' | 'GUJARATI';

export const PaymentReminderModal: React.FC<PaymentReminderModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const { currentBusiness, showToast } = useApp();

  const [tone, setTone] = useState<ReminderTone>('FRIENDLY');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [customPhone, setCustomPhone] = useState<string>(
    invoice.customerAddress?.phone || '+91'
  );

  if (!isOpen) return null;

  const payableAmount = invoice.balanceDue > 0 ? invoice.balanceDue : invoice.grandTotal;
  const formattedAmount = formatCurrency(payableAmount, invoice.currency);
  const customerName = invoice.customerName || 'Valued Client';
  const businessName = currentBusiness.name;

  // Generate dynamic message body based on tone
  const getMessageTemplate = (selectedTone: ReminderTone): { subject: string; body: string } => {
    switch (selectedTone) {
      case 'FRIENDLY':
        return {
          subject: `Friendly Reminder: Invoice #${invoice.invoiceNumber} from ${businessName}`,
          body: `Dear ${customerName},\n\nWe hope you are having a wonderful day!\n\nThis is a friendly reminder that Invoice #${invoice.invoiceNumber} for the amount of ${formattedAmount} is scheduled for payment by ${invoice.dueDate}.\n\nIf you have already processed this payment, please disregard this note. Otherwise, please remit at your earliest convenience.\n\nThank you for your business!\n\nWarm regards,\n${businessName}`,
        };
      case 'DUE_TODAY':
        return {
          subject: `Payment Due Today: Invoice #${invoice.invoiceNumber} (${formattedAmount})`,
          body: `Hi ${customerName},\n\nThis is a quick notification that Invoice #${invoice.invoiceNumber} (${formattedAmount}) is due for payment today (${invoice.dueDate}).\n\nPlease find the invoice attached or remit payment via your preferred mode.\n\nUPI / Bank Details:\n- Bank: ${currentBusiness.bankDetails?.bankName || 'Registered Bank'}\n- A/C: ${currentBusiness.bankDetails?.accountNumber || 'Pending'}\n- IFSC: ${currentBusiness.bankDetails?.ifscOrSwift || 'Pending'}\n\nThank you,\n${businessName}`,
        };
      case 'OVERDUE':
        return {
          subject: `OVERDUE: Invoice #${invoice.invoiceNumber} Payment Pending`,
          body: `Urgent Attention: ${customerName},\n\nOur accounts department shows that Invoice #${invoice.invoiceNumber} for ${formattedAmount} was due on ${invoice.dueDate} and remains pending.\n\nWe kindly request you to prioritize this settlement today to keep your account in good standing.\n\nPlease confirm once payment has been executed.\n\nSincerely,\nFinance & Accounts Team\n${businessName}`,
        };
      case 'FINAL_NOTICE':
        return {
          subject: `FINAL NOTICE: Outstanding Payment for Invoice #${invoice.invoiceNumber}`,
          body: `FORMAL NOTICE\n\nTo: ${customerName}\nRe: Outstanding Balance on Invoice #${invoice.invoiceNumber}\nAmount Due: ${formattedAmount}\n\nDespite previous reminders, the above amount remains severely overdue since ${invoice.dueDate}.\n\nPlease settle this invoice immediately within 48 hours to avoid service suspension and statutory interest charges under applicable commercial laws.\n\nRegards,\nLegal & Recovery Department\n${businessName}`,
        };
      case 'GUJARATI':
        return {
          subject: `બિલ ચુકવણી રીમાઇન્ડર: Invoice #${invoice.invoiceNumber} - ${businessName}`,
          body: `નમસ્તે ${customerName},\n\n${businessName} તરફથી નમ્ર વિનંતી કે તમારા ઇનવોઇસ #${invoice.invoiceNumber} ની બાકી રકમ ${formattedAmount} ની ચુકવણીની છેલ્લી તારીખ ${invoice.dueDate} છે.\n\nકૃપા કરીને આ રકમ સમયસર જમા કરાવી આપશો.\nજો તમે પેમેન્ટ કરી દીધું હોય તો આ મેસેજ અવગણશો.\n\nઆભાર,\n${businessName}`,
        };
    }
  };

  const { subject, body } = getMessageTemplate(tone);
  const [editableBody, setEditableBody] = useState<string>(body);

  // When tone changes, refresh the template body
  const handleToneSelect = (newTone: ReminderTone) => {
    setTone(newTone);
    const templ = getMessageTemplate(newTone);
    setEditableBody(templ.body);
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenWhatsApp = () => {
    const cleanPhone = customPhone.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(editableBody);
    const waUrl = cleanPhone.length > 5
      ? `https://wa.me/${cleanPhone}?text=${encodedText}`
      : `https://api.whatsapp.com/send?text=${encodedText}`;

    window.open(waUrl, '_blank');
    showToast('Opening WhatsApp...', 'success');
  };

  const handleOpenEmail = () => {
    const mailtoUrl = `mailto:${invoice.customerEmail || ''}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(editableBody)}`;
    window.location.href = mailtoUrl;
    showToast('Opening your default mail client...', 'success');
  };

  return (
    <div
      id="payment-reminder-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        id="payment-reminder-modal"
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-200">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Payment Follow-Up & Reminder Suite
              </h2>
              <p className="text-xs text-slate-500">
                1-Click WhatsApp & Email automated message dispatcher for Invoice #{invoice.invoiceNumber}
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

        {/* Client & Balance Bar */}
        <div className="px-6 py-3 bg-emerald-50/60 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-600 font-semibold">Recipient:</span>
            <span className="font-bold text-slate-900">{customerName}</span>
            {invoice.customerEmail && (
              <span className="text-slate-400 font-mono text-[11px]">({invoice.customerEmail})</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-700 font-semibold">Balance Due:</span>
            <span className="font-black text-emerald-950 font-mono text-sm">
              {formattedAmount}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs sm:text-sm">
          {/* Tone Selector */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 text-xs block">Select Reminder Tone:</label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleToneSelect('FRIENDLY')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tone === 'FRIENDLY'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                😊 Polite Early Notice
              </button>
              <button
                type="button"
                onClick={() => handleToneSelect('DUE_TODAY')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tone === 'DUE_TODAY'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                ⏰ Due Today Alert
              </button>
              <button
                type="button"
                onClick={() => handleToneSelect('OVERDUE')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tone === 'OVERDUE'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                ⚠️ Overdue Notice
              </button>
              <button
                type="button"
                onClick={() => handleToneSelect('FINAL_NOTICE')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tone === 'FINAL_NOTICE'
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                ⚖️ Final Demand Notice
              </button>
              <button
                type="button"
                onClick={() => handleToneSelect('GUJARATI')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tone === 'GUJARATI'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                🇮🇳 ગુજરાતી (Gujarati)
              </button>
            </div>
          </div>

          {/* WhatsApp Phone Input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1 text-xs">
                Recipient WhatsApp Phone Number
              </label>
              <div className="flex items-center gap-1.5">
                <div className="px-3 py-2 bg-slate-100 border border-slate-300 rounded-xl text-xs font-mono text-slate-600 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-xs outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1 text-xs">
                Email Subject Line
              </label>
              <input
                type="text"
                readOnly
                value={subject}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-700 select-all"
              />
            </div>
          </div>

          {/* Message Text Editor */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-800 text-xs">Formatted Message Content:</label>
              <button
                type="button"
                onClick={() => copyToClipboard(editableBody, 'body_text')}
                className="text-indigo-600 hover:text-indigo-800 font-semibold text-xs flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'body_text' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'body_text' ? 'Copied!' : 'Copy Text'}</span>
              </button>
            </div>
            <textarea
              rows={8}
              value={editableBody}
              onChange={(e) => setEditableBody(e.target.value)}
              className="w-full p-3.5 border border-slate-300 rounded-2xl text-xs font-mono bg-white outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 leading-relaxed"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenEmail}
              className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-semibold shadow-2xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-indigo-600" />
              <span>Send via Email</span>
            </button>

            <button
              type="button"
              onClick={handleOpenWhatsApp}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-200 flex items-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send on WhatsApp Web</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
