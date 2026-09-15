import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Plus,
  Trash2,
  ArrowLeft,
  Save,
  Send,
  Building2,
  User,
  Calculator,
  Percent,
  CheckCircle2,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS, calculateTaxExclusive, calculateTaxInclusive } from '../../utils/taxEngine';
import { formatCurrency, SUPPORTED_CURRENCIES } from '../../utils/currencies';
import { Invoice, InvoiceLineItem } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { CurrencyConverterWidget } from '../../components/common/CurrencyConverterWidget';

export const InvoiceEditorView: React.FC = () => {
  const {
    currentBusiness,
    currentBusinessCustomers,
    currentBusinessProducts,
    addInvoice,
    setCurrentView,
    setSelectedInvoiceId,
    showToast,
  } = useApp();

  const countryConfig = COUNTRY_TAX_CONFIGS[currentBusiness.country] || COUNTRY_TAX_CONFIGS['IN'];

  // Form State
  const [invoiceNumber, setInvoiceNumber] = useState(
    `${currentBusiness.invoicePrefix || 'INV-'}${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [currency, setCurrency] = useState(currentBusiness.currency);
  const [exchangeRate, setExchangeRate] = useState<number>(1.0);
  const [isCustomRate, setIsCustomRate] = useState<boolean>(false);
  const [isReverseCharge, setIsReverseCharge] = useState(false);
  const [isExportUnderLUT, setIsExportUnderLUT] = useState(false);

  // Customer State
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerTaxNumber, setCustomerTaxNumber] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCountry, setCustomerCountry] = useState(currentBusiness.country);

  // Line items
  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([
    {
      id: 'item-1',
      description: 'Cloud Infrastructure Consulting & Tax Setup',
      hsnSacCode: '998313',
      quantity: 1,
      unitPrice: 1000,
      discountPercent: 0,
      taxRate: isExportUnderLUT ? 0 : countryConfig.standardRate,
      isTaxInclusive: false,
      taxAmount: 0,
      lineTotal: 0,
    },
  ]);

  const [shippingFee, setShippingFee] = useState<number>(0);
  const [notes, setNotes] = useState(
    'Payment is due within 15 days of invoice date. Thank you for your valued business.'
  );
  const [terms, setTerms] = useState(
    '1. All disputes subject to local jurisdiction.\n2. Invoices overdue by 30 days are subject to statutory interest.\n3. Goods/Services supplied under standard B2B compliance terms.'
  );

  // Sync customer selection
  const handleCustomerSelect = (custId: string) => {
    setSelectedCustomerId(custId);
    const found = currentBusinessCustomers.find((c) => c.id === custId);
    if (found) {
      setCustomerName(found.name);
      setCustomerEmail(found.email);
      setCustomerTaxNumber(found.taxNumber || '');
      setCustomerAddress(`${found.billingAddress.street}, ${found.billingAddress.city}, ${found.billingAddress.state || ''} ${found.billingAddress.postalCode}`);
      setCustomerCountry(found.billingAddress.country);
      if (found.currency) {
        setCurrency(found.currency);
      }
    }
  };

  const handleAddProductToLines = (prodId: string) => {
    const prod = currentBusinessProducts.find((p) => p.id === prodId);
    if (prod) {
      const newLine: InvoiceLineItem = {
        id: `item-${Date.now()}`,
        productId: prod.id,
        description: prod.name,
        hsnSacCode: prod.hsnSacCode || '',
        quantity: 1,
        unitPrice: prod.unitPrice,
        discountPercent: 0,
        taxRate: isExportUnderLUT ? 0 : prod.taxRate,
        taxAmount: 0,
        lineTotal: 0,
      };
      setLineItems([...lineItems, newLine]);
    }
  };

  const updateLineItem = (index: number, fields: Partial<InvoiceLineItem>) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], ...fields };
    setLineItems(updated);
  };

  const removeLineItem = (index: number) => {
    if (lineItems.length <= 1) return;
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const addEmptyLineItem = () => {
    setLineItems([
      ...lineItems,
      {
        id: `item-${Date.now()}`,
        description: '',
        hsnSacCode: '',
        quantity: 1,
        unitPrice: 0,
        discountPercent: 0,
        taxRate: isExportUnderLUT ? 0 : countryConfig.standardRate,
        isTaxInclusive: false,
        taxAmount: 0,
        lineTotal: 0,
      },
    ]);
  };

  // Calculations
  let calculatedSubTotal = 0;
  let calculatedTotalTax = 0;

  const processedLineItems = lineItems.map((item) => {
    const baseItemPrice = item.quantity * item.unitPrice;
    const discountedBase = baseItemPrice * (1 - (item.discountPercent || 0) / 100);

    const calc = item.isTaxInclusive
      ? calculateTaxInclusive({ grossAmount: discountedBase, taxRate: item.taxRate, countryCode: currentBusiness.country })
      : calculateTaxExclusive({ netAmount: discountedBase, taxRate: item.taxRate, countryCode: currentBusiness.country });

    calculatedSubTotal += calc.netAmount;
    calculatedTotalTax += calc.taxAmount;

    return {
      ...item,
      taxAmount: calc.taxAmount,
      lineTotal: calc.grossAmount,
    };
  });

  const grandTotal = calculatedSubTotal + calculatedTotalTax + shippingFee;

  const handleApplyPriceToLineItem = (calculatedUnitPrice: number) => {
    if (lineItems.length > 0) {
      const updated = [...lineItems];
      updated[0] = { ...updated[0], unitPrice: calculatedUnitPrice };
      setLineItems(updated);
      showToast(`Applied converted rate: ${formatCurrency(calculatedUnitPrice, currency)}`, 'success');
    }
  };

  const handleSave = (status: 'DRAFT' | 'SENT') => {
    if (!customerName.trim()) {
      showToast('Please provide a customer name', 'error');
      return;
    }

    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      businessId: currentBusiness.id,
      invoiceNumber,
      issueDate,
      dueDate,
      customerId: selectedCustomerId || undefined,
      customerName,
      customerEmail,
      customerTaxNumber,
      customerAddress,
      currency,
      exchangeRate: exchangeRate || 1,
      items: processedLineItems,
      subTotal: calculatedSubTotal,
      totalTax: calculatedTotalTax,
      shippingFee,
      discountTotal: 0,
      grandTotal,
      amountPaid: 0,
      balanceDue: grandTotal,
      status,
      notes,
      terms,
      isReverseCharge,
      isExportUnderLUT,
      taxType: currentBusiness.taxType,
    };

    addInvoice(newInvoice);
    setSelectedInvoiceId(newInvoice.id);
    setCurrentView('invoice-detail');
    showToast(`Invoice ${invoiceNumber} created successfully`, 'success');
  };

  return (
    <div id="invoice-editor-view" className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <WorkspaceSubNav activeTab="invoice-new" />

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentView('invoices')}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Create Statutory Tax Invoice
            </h1>
            <p className="text-xs text-slate-500">
              Workspace: {currentBusiness.name} ({currentBusiness.country} • {currentBusiness.taxType})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSave('DRAFT')}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save as Draft</span>
          </button>
          <button
            type="button"
            onClick={() => handleSave('SENT')}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Finalize & Issue</span>
          </button>
        </div>
      </div>

      {/* Invoice Meta Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        {/* Left Customer Box (6 Cols) */}
        <div className="md:col-span-6 space-y-4 border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
              <User className="w-4 h-4" /> Bill To Customer
            </h3>
            {currentBusinessCustomers.length > 0 && (
              <select
                value={selectedCustomerId}
                onChange={(e) => handleCustomerSelect(e.target.value)}
                className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700"
              >
                <option value="">-- Quick Load Saved Customer --</option>
                {currentBusinessCustomers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.taxNumber || 'No Tax ID'})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Customer / Entity Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Global Solutions Ltd"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Customer Email</label>
                <input
                  type="email"
                  placeholder="billing@customer.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Customer Tax / {currentBusiness.taxType} ID</label>
                <input
                  type="text"
                  placeholder="e.g. GSTIN / VAT Number"
                  value={customerTaxNumber}
                  onChange={(e) => setCustomerTaxNumber(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Billing Address & Location</label>
              <textarea
                rows={2}
                placeholder="Full address, city, state, postal code"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Right Invoice Info (6 Cols) */}
        <div className="md:col-span-6 space-y-4 text-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-indigo-600" /> Invoice Parameters
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Invoice Number *</label>
              <input
                type="text"
                required
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                {SUPPORTED_CURRENCIES.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.code} - {curr.name} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Issue Date</label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
              />
            </div>
          </div>

          {/* Statutory Options */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isReverseCharge}
                onChange={(e) => setIsReverseCharge(e.target.checked)}
                className="rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="font-medium text-slate-800">Reverse Charge Mechanism (RCM) applies</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isExportUnderLUT}
                onChange={(e) => {
                  const val = e.target.checked;
                  setIsExportUnderLUT(val);
                  if (val) {
                    setLineItems(lineItems.map((item) => ({ ...item, taxRate: 0 })));
                  }
                }}
                className="rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="font-medium text-slate-800">Export of Supply under LUT / Bond (0% Tax)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Real-Time Currency Conversion & Base Value Suggester Widget */}
      <CurrencyConverterWidget
        invoiceCurrency={currency}
        baseCurrency={currentBusiness.currency}
        subtotal={calculatedSubTotal}
        totalTax={calculatedTotalTax}
        grandTotal={grandTotal}
        taxType={currentBusiness.taxType}
        onExchangeRateChange={(r, isCustom) => {
          setExchangeRate(r);
          setIsCustomRate(isCustom);
        }}
        onApplyPriceToLineItem={handleApplyPriceToLineItem}
      />

      {/* Line Items Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-900 text-sm">Line Items & Tariff Codes</h3>
            <span className="text-xs text-slate-400">({lineItems.length} items)</span>
          </div>

          {/* Quick Product Pick */}
          {currentBusinessProducts.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Insert Catalog Item:</span>
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleAddProductToLines(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700"
              >
                <option value="">-- Choose from Catalog --</option>
                {currentBusinessProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({formatCurrency(p.unitPrice, currency)})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[700px]">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3 w-5/12">Item Description</th>
                <th className="p-3 w-2/12">HSN / SAC</th>
                <th className="p-3 w-1/12 text-center">Qty</th>
                <th className="p-3 w-2/12">Unit Price</th>
                <th className="p-3 w-1/12 text-center">Tax %</th>
                <th className="p-3 w-2/12 text-right">Line Total</th>
                <th className="p-3 w-12 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lineItems.map((item, index) => {
                const baseItemPrice = item.quantity * item.unitPrice;
                const discountedBase = baseItemPrice * (1 - (item.discountPercent || 0) / 100);
                const calc = item.isTaxInclusive
                  ? calculateTaxInclusive({ grossAmount: discountedBase, taxRate: item.taxRate, countryCode: currentBusiness.country })
                  : calculateTaxExclusive({ netAmount: discountedBase, taxRate: item.taxRate, countryCode: currentBusiness.country });

                return (
                  <tr key={item.id} className="align-top hover:bg-slate-50/50">
                    <td className="p-3">
                      <input
                        type="text"
                        placeholder="Service or product description"
                        value={item.description}
                        onChange={(e) => updateLineItem(index, { description: e.target.value })}
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="text"
                        placeholder="e.g. 998313"
                        value={item.hsnSacCode || ''}
                        onChange={(e) => updateLineItem(index, { hsnSacCode: e.target.value })}
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono text-center"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateLineItem(index, { quantity: Math.max(1, Number(e.target.value)) })}
                        className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 text-center font-bold"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.unitPrice}
                        onChange={(e) => updateLineItem(index, { unitPrice: Math.max(0, Number(e.target.value)) })}
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold"
                      />
                    </td>
                    <td className="p-3">
                      <select
                        value={item.taxRate}
                        disabled={isExportUnderLUT}
                        onChange={(e) => updateLineItem(index, { taxRate: Number(e.target.value) })}
                        className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-bold"
                      >
                        {countryConfig.rates.map((r) => (
                          <option key={r} value={r}>
                            {r}%
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3 text-right">
                      <div className="font-bold text-slate-900">
                        {formatCurrency(calc.grossAmount, currency)}
                      </div>
                      <div className="text-[10px] text-purple-700">
                        Tax: {formatCurrency(calc.taxAmount, currency)}
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => removeLineItem(index)}
                        disabled={lineItems.length <= 1}
                        className="p-1.5 text-slate-400 hover:text-rose-600 disabled:opacity-30 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={addEmptyLineItem}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Another Line Item</span>
        </button>
      </div>

      {/* Bottom Section: Notes & Summary Tally */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Notes (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs text-xs">
            <h4 className="font-bold text-slate-900">Payment Notes & Bank Instructions</h4>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs text-xs">
            <h4 className="font-bold text-slate-900">Terms & Statutory Invoicing Conditions</h4>
            <textarea
              rows={3}
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
            />
          </div>
        </div>

        {/* Right Financial Calculation Tally (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
            Invoice Financial Summary
          </h4>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Taxable Net Amount:</span>
              <span className="font-bold text-slate-900">{formatCurrency(calculatedSubTotal, currency)}</span>
            </div>

            <div className="flex justify-between text-purple-700">
              <span>Total Statutory {currentBusiness.taxType}:</span>
              <span className="font-bold">{formatCurrency(calculatedTotalTax, currency)}</span>
            </div>

            {currentBusiness.country === 'IN' && !isExportUnderLUT && calculatedTotalTax > 0 && (
              <div className="p-2.5 bg-slate-50 rounded-xl space-y-1 text-[11px] text-slate-600">
                <div className="flex justify-between">
                  <span>Central GST (CGST - 50%):</span>
                  <span className="font-mono font-semibold">{formatCurrency(calculatedTotalTax / 2, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span>State GST (SGST - 50%):</span>
                  <span className="font-mono font-semibold">{formatCurrency(calculatedTotalTax / 2, currency)}</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-600">Shipping / Freight:</span>
              <input
                type="number"
                min="0"
                value={shippingFee}
                onChange={(e) => setShippingFee(Math.max(0, Number(e.target.value)))}
                className="w-28 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-semibold text-slate-900"
              />
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-extrabold text-slate-900">
              <span>Grand Total Payable:</span>
              <span className="text-indigo-600">{formatCurrency(grandTotal, currency)}</span>
            </div>

            {currency !== currentBusiness.currency && (
              <div className="p-3 bg-gradient-to-r from-indigo-50/80 to-purple-50/80 rounded-xl border border-indigo-100 text-xs space-y-1.5 mt-2">
                <div className="flex justify-between items-center text-indigo-950 font-semibold text-[11px]">
                  <span>Home Base Currency Eqv. ({currentBusiness.currency}):</span>
                  <span className="font-extrabold font-mono text-xs text-indigo-900">
                    {formatCurrency(grandTotal * exchangeRate, currentBusiness.currency)}
                  </span>
                </div>
                <div className="text-[10px] text-indigo-600 flex justify-between items-center font-mono">
                  <span>Exchange Rate:</span>
                  <span>1 {currency} = {exchangeRate.toFixed(4)} {currentBusiness.currency}</span>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 space-y-2">
            <button
              type="button"
              onClick={() => handleSave('SENT')}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Finalize & Issue Tax Invoice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
