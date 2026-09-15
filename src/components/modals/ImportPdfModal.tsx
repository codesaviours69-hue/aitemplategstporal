import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
  Loader2,
  Plus,
  Trash2,
  ArrowRight,
  Receipt,
  FileCheck,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/currencies';
import { Invoice, Expense, InvoiceItem, InvoiceStatus } from '../../types';

interface ImportPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: 'INVOICE' | 'EXPENSE';
}

export const ImportPdfModal: React.FC<ImportPdfModalProps> = ({
  isOpen,
  onClose,
  defaultType = 'INVOICE',
}) => {
  const { currentBusiness, addInvoice, addExpense, showToast } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [step, setStep] = useState<'UPLOAD' | 'REVIEW'>('UPLOAD');

  // Extracted Form State
  const [targetType, setTargetType] = useState<'INVOICE' | 'EXPENSE'>(defaultType);
  const [invoiceNumber, setInvoiceNumber] = useState<string>('');
  const [partyName, setPartyName] = useState<string>('');
  const [partyTaxNumber, setPartyTaxNumber] = useState<string>('');
  const [issueDate, setIssueDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState<string>(
    new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0]
  );
  const [currency, setCurrency] = useState<string>(currentBusiness.currency);
  const [taxType, setTaxType] = useState<string>(currentBusiness.taxType);
  const [category, setCategory] = useState<string>('Software & Cloud SaaS');
  const [isTaxDeductible, setIsTaxDeductible] = useState<boolean>(true);
  const [notes, setNotes] = useState<string>('');

  const [items, setItems] = useState<
    Array<{
      id: string;
      description: string;
      hsnSacCode: string;
      quantity: number;
      unitPrice: number;
      taxRate: number;
      taxAmount: number;
      lineTotal: number;
    }>
  >([
    {
      id: 'it-1',
      description: 'Consulting Services',
      hsnSacCode: '998311',
      quantity: 1,
      unitPrice: 1000,
      taxRate: 18,
      taxAmount: 180,
      lineTotal: 1180,
    },
  ]);

  if (!isOpen) return null;

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const b64 = reader.result as string;
      setFileBase64(b64);
    };
    reader.readAsDataURL(file);
  };

  const handleStartExtraction = async () => {
    if (!selectedFile && !fileBase64) return;

    setIsProcessing(true);
    try {
      const res = await fetch('/api/ai/extract-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileBase64,
          mimeType: selectedFile?.type || 'application/pdf',
          fileName: selectedFile?.name || 'document.pdf',
        }),
      });

      const json = await res.json();
      if (json.success && json.extractedData) {
        const data = json.extractedData;
        setInvoiceNumber(data.invoiceNumber || `IMP-${Math.floor(1000 + Math.random() * 9000)}`);
        setPartyName(data.partyName || 'Extracted Partner');
        setPartyTaxNumber(data.partyTaxNumber || '');
        if (data.issueDate) setIssueDate(data.issueDate);
        if (data.dueDate) setDueDate(data.dueDate);
        if (data.currency) setCurrency(data.currency);
        if (data.taxType) setTaxType(data.taxType);
        if (data.notes) setNotes(data.notes);

        if (Array.isArray(data.items) && data.items.length > 0) {
          setItems(
            data.items.map((it: any, idx: number) => {
              const qty = Number(it.quantity) || 1;
              const price = Number(it.unitPrice) || 0;
              const rate = Number(it.taxRate) || 0;
              const lineBase = qty * price;
              const tax = (lineBase * rate) / 100;
              return {
                id: `it-${Date.now()}-${idx}`,
                description: it.description || 'Imported item',
                hsnSacCode: it.hsnSacCode || '',
                quantity: qty,
                unitPrice: price,
                taxRate: rate,
                taxAmount: it.taxAmount || tax,
                lineTotal: it.lineTotal || lineBase + tax,
              };
            })
          );
        }

        setStep('REVIEW');
        showToast('PDF data extracted successfully. Please review below.', 'success');
      } else {
        throw new Error(json.error || 'Failed to extract PDF data');
      }
    } catch (err: any) {
      console.error('PDF extraction failed:', err);
      // Fallback review
      setInvoiceNumber(`IMP-${Math.floor(1000 + Math.random() * 9000)}`);
      setPartyName(selectedFile?.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Imported Client');
      setStep('REVIEW');
      showToast('Loaded into review mode for verification', 'info');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUseSample = () => {
    setSelectedFile(new File(['sample'], 'Sample_Invoice_Corp_2026.pdf', { type: 'application/pdf' }));
    setInvoiceNumber('INV-2026-9810');
    setPartyName('Zenith Tech Enterprises');
    setPartyTaxNumber('27AAACZ1234F1Z5');
    setCurrency(currentBusiness.currency);
    setTaxType(currentBusiness.taxType);
    setNotes('Imported from sample statutory PDF invoice');
    setItems([
      {
        id: 'it-s1',
        description: 'Enterprise Cloud Architecture Setup',
        hsnSacCode: '998313',
        quantity: 1,
        unitPrice: 2500,
        taxRate: 18,
        taxAmount: 450,
        lineTotal: 2950,
      },
      {
        id: 'it-s2',
        description: 'Statutory Tax Audit Consultation',
        hsnSacCode: '998222',
        quantity: 2,
        unitPrice: 400,
        taxRate: 18,
        taxAmount: 144,
        lineTotal: 944,
      },
    ]);
    setStep('REVIEW');
  };

  // Line Items Calculation
  const subtotal = items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
  const totalTax = items.reduce((sum, it) => sum + (it.quantity * it.unitPrice * it.taxRate) / 100, 0);
  const grandTotal = subtotal + totalTax;

  const handleUpdateItem = (id: string, field: string, value: any) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        const lineBase = updated.quantity * updated.unitPrice;
        updated.taxAmount = (lineBase * updated.taxRate) / 100;
        updated.lineTotal = lineBase + updated.taxAmount;
        return updated;
      })
    );
  };

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `it-${Date.now()}`,
        description: 'New Item',
        hsnSacCode: '',
        quantity: 1,
        unitPrice: 100,
        taxRate: 18,
        taxAmount: 18,
        lineTotal: 118,
      },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleSaveImport = () => {
    if (!partyName.trim()) {
      showToast('Party / Client name is required', 'error');
      return;
    }

    if (targetType === 'INVOICE') {
      const invoiceLineItems: InvoiceItem[] = items.map((it) => ({
        id: it.id,
        description: it.description,
        hsnSacCode: it.hsnSacCode,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        taxRate: it.taxRate,
        taxAmount: (it.quantity * it.unitPrice * it.taxRate) / 100,
        lineTotal: it.quantity * it.unitPrice * (1 + it.taxRate / 100),
      }));

      const newInvoice: Invoice = {
        id: `inv-${Date.now()}`,
        businessId: currentBusiness.id,
        invoiceNumber: invoiceNumber.trim() || `INV-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: partyName.trim(),
        customerTaxNumber: partyTaxNumber.trim(),
        customerAddress: '123 Business Boulevard',
        issueDate,
        dueDate,
        currency,
        taxType,
        items: invoiceLineItems,
        subTotal: subtotal,
        subtotal: subtotal,
        totalTax,
        taxTotal: totalTax,
        grandTotal,
        amountPaid: 0,
        balanceDue: grandTotal,
        status: 'SENT' as InvoiceStatus,
        notes: notes || `Imported from PDF: ${selectedFile?.name || 'Document'}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addInvoice(newInvoice);
      showToast(`Invoice ${newInvoice.invoiceNumber} successfully imported into records!`, 'success');
    } else {
      // Import as Expense
      const newExpense: Expense = {
        id: `exp-${Date.now()}`,
        businessId: currentBusiness.id,
        vendor: partyName.trim(),
        vendorTaxNumber: partyTaxNumber.trim(),
        category,
        amount: subtotal,
        currency,
        taxRate: items[0]?.taxRate || 18,
        taxAmount: totalTax,
        isTaxDeductible,
        date: issueDate,
        notes: notes || `Imported from PDF bill: ${selectedFile?.name || 'Document'}`,
      };

      addExpense(newExpense);
      showToast(`Expense from ${newExpense.vendor} recorded with ITC credit!`, 'success');
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-slate-200 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Import Invoice / Receipt PDF
              </h2>
              <p className="text-xs text-slate-500">
                Upload any PDF invoice, vendor bill, or receipt to automatically extract data.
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

        {/* Step 1: Upload Dropzone */}
        {step === 'UPLOAD' && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer ${
                selectedFile
                  ? 'border-indigo-400 bg-indigo-50/40'
                  : 'border-slate-300 hover:border-indigo-400 bg-slate-50 hover:bg-slate-50/80'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".pdf,.png,.jpg,.jpeg"
                className="hidden"
              />

              <div className="w-14 h-14 rounded-2xl bg-white text-indigo-600 flex items-center justify-center mx-auto shadow-sm border border-slate-100 mb-3">
                <FileText className="w-7 h-7" />
              </div>

              {selectedFile ? (
                <div className="space-y-1">
                  <div className="font-bold text-slate-900 text-sm">{selectedFile.name}</div>
                  <div className="text-xs text-slate-500">
                    {(selectedFile.size / 1024).toFixed(1)} KB • Ready for extraction
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="text-sm font-bold text-slate-800">
                    Drag & Drop your Invoice / Bill PDF here
                  </div>
                  <div className="text-xs text-slate-500">
                    or <span className="text-indigo-600 underline font-semibold">browse files</span> from your computer (PDF, PNG, JPG)
                  </div>
                </div>
              )}
            </div>

            {/* Quick Sample Option */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>Don&apos;t have a PDF ready? Try with a pre-configured sample document:</span>
              </div>
              <button
                type="button"
                onClick={handleUseSample}
                className="px-3 py-1.5 bg-white hover:bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Load Sample Invoice PDF
              </button>
            </div>

            {/* Extraction Trigger */}
            <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!selectedFile || isProcessing}
                onClick={handleStartExtraction}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting PDF Data...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    <span>Extract & Parse Document</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Review and Edit Extracted Data */}
        {step === 'REVIEW' && (
          <div className="space-y-5 text-xs">
            {/* Target Destination Switch */}
            <div className="p-3 bg-indigo-50/70 border border-indigo-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="font-bold text-indigo-950 block">Import Destination:</span>
                <span className="text-slate-600 text-[11px]">
                  Choose whether this document is an outgoing sales invoice or an incoming vendor expense.
                </span>
              </div>
              <div className="flex items-center bg-white p-1 rounded-xl border border-indigo-200">
                <button
                  type="button"
                  onClick={() => setTargetType('INVOICE')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    targetType === 'INVOICE'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tax Invoice (Receivable)
                </button>
                <button
                  type="button"
                  onClick={() => setTargetType('EXPENSE')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                    targetType === 'EXPENSE'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Vendor Bill (Expense/ITC)
                </button>
              </div>
            </div>

            {/* General Meta Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {targetType === 'INVOICE' ? 'Customer / Client Name *' : 'Vendor / Supplier Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Document / Invoice Number
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tax Registration Number (GSTIN / VAT ID)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 27AAPFU0939F1ZV"
                  value={partyTaxNumber}
                  onChange={(e) => setPartyTaxNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Issue Date</label>
                  <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {targetType === 'INVOICE' ? 'Due Date' : 'Payment Date'}
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {targetType === 'EXPENSE' && (
              <div className="grid grid-cols-2 gap-3.5 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expense Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-900"
                  >
                    <option value="Software & Cloud SaaS">Software & Cloud SaaS</option>
                    <option value="Legal & Accounting Advisory">Legal & Accounting Advisory</option>
                    <option value="Office & Infrastructure">Office & Infrastructure</option>
                    <option value="Marketing & Advertising">Marketing & Advertising</option>
                    <option value="Travel & Logistics">Travel & Logistics</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div>
                    <span className="font-bold text-slate-800">Eligible for ITC Offset</span>
                    <span className="text-[11px] text-slate-500 block">Deductible tax credit</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isTaxDeductible}
                    onChange={(e) => setIsTaxDeductible(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 rounded-md border-slate-300 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Line Items Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Extracted Line Items ({items.length})</span>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="text-xs text-indigo-600 font-semibold hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Line Item</span>
                </button>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                    <tr>
                      <th className="p-2.5">Description</th>
                      <th className="p-2.5 w-20 text-center">HSN/SAC</th>
                      <th className="p-2.5 w-16 text-center">Qty</th>
                      <th className="p-2.5 w-24 text-right">Price</th>
                      <th className="p-2.5 w-16 text-center">Tax %</th>
                      <th className="p-2.5 w-28 text-right">Total</th>
                      <th className="p-2.5 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => handleUpdateItem(item.id, 'description', e.target.value)}
                            className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.hsnSacCode}
                            onChange={(e) => handleUpdateItem(item.id, 'hsnSacCode', e.target.value)}
                            className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-center font-mono text-[11px]"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleUpdateItem(item.id, 'quantity', Math.max(1, Number(e.target.value)))
                            }
                            className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-center font-bold"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) =>
                              handleUpdateItem(item.id, 'unitPrice', Math.max(0, Number(e.target.value)))
                            }
                            className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            value={item.taxRate}
                            onChange={(e) =>
                              handleUpdateItem(item.id, 'taxRate', Math.max(0, Number(e.target.value)))
                            }
                            className="w-full px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-center font-semibold text-purple-700"
                          />
                        </td>
                        <td className="p-2 text-right font-bold text-slate-900 font-mono">
                          {formatCurrency(item.lineTotal, currency)}
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Calculations Total Summary */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row justify-between gap-4">
              <div className="text-slate-500">
                <span className="font-bold text-slate-700">Calculated Verification:</span>
                <p className="text-[11px] mt-0.5">
                  Subtotal: {formatCurrency(subtotal, currency)} • Tax ({taxType}): {formatCurrency(totalTax, currency)}
                </p>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500 uppercase font-semibold">Grand Total</div>
                <div className="text-lg font-black text-indigo-600 font-mono">
                  {formatCurrency(grandTotal, currency)}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep('UPLOAD')}
                className="px-3 py-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                ← Back to Upload
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveImport}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-200 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>
                    Confirm & Save to {targetType === 'INVOICE' ? 'Invoices' : 'Expenses'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
