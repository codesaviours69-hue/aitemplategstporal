import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  FileSpreadsheet,
  Download,
  AlertCircle,
  CheckCircle2,
  Table,
  Users,
  Package,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  downloadCustomerCsvTemplate,
  downloadProductCsvTemplate,
  parseCustomersCSV,
  parseProductsCSV,
} from '../../utils/csvTemplates';
import { formatCurrency } from '../../utils/currencies';
import { Customer, Product } from '../../types';

interface ImportCsvModalProps {
  isOpen: boolean;
  onClose: () => void;
  entityType: 'CUSTOMERS' | 'PRODUCTS';
}

export const ImportCsvModal: React.FC<ImportCsvModalProps> = ({
  isOpen,
  onClose,
  entityType,
}) => {
  const { currentBusiness, addCustomer, addProduct, showToast } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState<string>('');
  const [csvContent, setCsvContent] = useState<string>('');
  const [parsedCustomers, setParsedCustomers] = useState<Customer[]>([]);
  const [parsedProducts, setParsedProducts] = useState<Product[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleFileChange = (file: File) => {
    if (!file.name.endsWith('.csv') && !file.name.endsWith('.txt')) {
      showToast('Please upload a valid CSV file (.csv)', 'error');
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCsvContent(text);
      processCsvText(text);
    };
    reader.readAsText(file);
  };

  const processCsvText = (text: string) => {
    if (entityType === 'CUSTOMERS') {
      const result = parseCustomersCSV(
        text,
        currentBusiness.id,
        currentBusiness.currency,
        currentBusiness.country
      );
      setParsedCustomers(result.customers);
      setErrors(result.errors);
    } else {
      const result = parseProductsCSV(text, currentBusiness.id);
      setParsedProducts(result.products);
      setErrors(result.errors);
    }
  };

  const handleImport = () => {
    setIsProcessing(true);
    try {
      if (entityType === 'CUSTOMERS') {
        parsedCustomers.forEach((cust) => {
          addCustomer(cust);
        });
        showToast(`Successfully imported ${parsedCustomers.length} customer records!`, 'success');
      } else {
        parsedProducts.forEach((prod) => {
          addProduct(prod);
        });
        showToast(`Successfully imported ${parsedProducts.length} catalog items!`, 'success');
      }
      onClose();
    } catch (err: any) {
      showToast('Failed to save imported records', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadTemplate = () => {
    if (entityType === 'CUSTOMERS') {
      downloadCustomerCsvTemplate(currentBusiness);
    } else {
      downloadProductCsvTemplate(currentBusiness);
    }
    showToast('CSV template downloaded successfully', 'success');
  };

  return (
    <div
      id="csv-import-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        id="csv-import-modal"
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-200">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Bulk Import {entityType === 'CUSTOMERS' ? 'Customers & Clients' : 'Products & Services'}
              </h2>
              <p className="text-xs text-slate-500">
                Upload your existing database or spreadsheet in standard CSV format.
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm">
          {/* Step 1: Download Template Banner */}
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="font-bold text-indigo-950 flex items-center gap-1.5 text-xs">
                <span>Step 1: Download Standard Template</span>
              </div>
              <p className="text-[11px] text-indigo-700">
                Use our pre-formatted CSV template with columns customized for {currentBusiness.name}.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV Template</span>
            </button>
          </div>

          {/* Step 2: Upload CSV Area */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 block text-xs">
              Step 2: Upload your populated CSV file
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files?.[0]) {
                  handleFileChange(e.dataTransfer.files[0]);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-50/50'
                  : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv,text/plain"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleFileChange(e.target.files[0]);
                  }
                }}
              />
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-2xs">
                <Upload className="w-6 h-6" />
              </div>
              <p className="font-bold text-slate-800 text-xs sm:text-sm">
                {fileName ? fileName : 'Click to browse or drop your CSV file here'}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Supports standard comma-separated values (.csv)
              </p>
            </div>
          </div>

          {/* Validation Errors Notice */}
          {errors.length > 0 && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl space-y-1 text-xs">
              <div className="font-bold text-amber-900 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                Parsing Notices ({errors.length}):
              </div>
              <ul className="list-disc list-inside text-amber-800 text-[11px] space-y-0.5 max-h-24 overflow-y-auto">
                {errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Preview Table: Customers */}
          {entityType === 'CUSTOMERS' && parsedCustomers.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Ready to Import ({parsedCustomers.length} Customers)
                </span>
                <span className="text-[11px] text-slate-400">First 5 records preview:</span>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden overflow-x-auto">
                <table className="w-full text-[11px] text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Name</th>
                      <th className="p-2.5">Email</th>
                      <th className="p-2.5">Phone</th>
                      <th className="p-2.5">Tax ID / GSTIN</th>
                      <th className="p-2.5">City / State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {parsedCustomers.slice(0, 5).map((c, i) => (
                      <tr key={i} className="hover:bg-slate-50/60">
                        <td className="p-2.5 font-bold text-slate-900">{c.name}</td>
                        <td className="p-2.5 truncate max-w-[140px]">{c.email}</td>
                        <td className="p-2.5 font-mono">{c.phone || '—'}</td>
                        <td className="p-2.5 font-mono">{c.taxNumber || '—'}</td>
                        <td className="p-2.5">
                          {c.billingAddress?.city || ''}{' '}
                          {c.billingAddress?.state ? `(${c.billingAddress.state})` : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Preview Table: Products */}
          {entityType === 'PRODUCTS' && parsedProducts.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Ready to Import ({parsedProducts.length} Items)
                </span>
                <span className="text-[11px] text-slate-400">First 5 records preview:</span>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden overflow-x-auto">
                <table className="w-full text-[11px] text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Item Name</th>
                      <th className="p-2.5">SKU</th>
                      <th className="p-2.5">HSN/SAC</th>
                      <th className="p-2.5">Type</th>
                      <th className="p-2.5">Unit Price</th>
                      <th className="p-2.5">Tax Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {parsedProducts.slice(0, 5).map((p, i) => (
                      <tr key={i} className="hover:bg-slate-50/60">
                        <td className="p-2.5 font-bold text-slate-900">{p.name}</td>
                        <td className="p-2.5 font-mono">{p.sku || '—'}</td>
                        <td className="p-2.5 font-mono">{p.hsnSacCode || '—'}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                              p.type === 'GOODS'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {p.type}
                          </span>
                        </td>
                        <td className="p-2.5 font-mono font-semibold text-slate-900">
                          {formatCurrency(p.unitPrice, currentBusiness.currency)}
                        </td>
                        <td className="p-2.5 font-mono">{p.taxRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={
              isProcessing ||
              (entityType === 'CUSTOMERS' ? parsedCustomers.length === 0 : parsedProducts.length === 0)
            }
            onClick={handleImport}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 disabled:opacity-50 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>
              {isProcessing
                ? 'Importing...'
                : entityType === 'CUSTOMERS'
                ? `Import ${parsedCustomers.length} Customers`
                : `Import ${parsedProducts.length} Products`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
