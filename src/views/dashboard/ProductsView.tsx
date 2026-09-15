import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Package,
  Plus,
  Search,
  Tag,
  Edit2,
  Trash2,
  Percent,
  Layers,
  Download,
  Upload,
  FileSpreadsheet,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';
import { Product } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';
import { ImportCsvModal } from '../../components/modals/ImportCsvModal';
import { downloadProductCsvTemplate } from '../../utils/csvTemplates';

export const ProductsView: React.FC = () => {
  const {
    currentBusinessProducts,
    currentBusiness,
    addProduct,
    updateProduct,
    deleteProduct,
    showToast,
  } = useApp();

  const countryConfig = COUNTRY_TAX_CONFIGS[currentBusiness.country] || COUNTRY_TAX_CONFIGS['IN'];

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [hsnSacCode, setHsnSacCode] = useState('');
  const [type, setType] = useState<'GOODS' | 'SERVICE'>('SERVICE');
  const [unitPrice, setUnitPrice] = useState<number>(100);
  const [taxRate, setTaxRate] = useState<number>(countryConfig.standardRate);
  const [description, setDescription] = useState('');

  const openCreateModal = () => {
    setEditingProduct(null);
    setName('');
    setSku(`SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setHsnSacCode('');
    setType('SERVICE');
    setUnitPrice(100);
    setTaxRate(countryConfig.standardRate);
    setDescription('');
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setName(prod.name);
    setSku(prod.sku || '');
    setHsnSacCode(prod.hsnSacCode || '');
    setType(prod.type);
    setUnitPrice(prod.unitPrice);
    setTaxRate(prod.taxRate);
    setDescription(prod.description || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name,
        sku,
        hsnSacCode,
        type,
        unitPrice,
        taxRate,
        description,
      });
      showToast('Catalog item updated', 'success');
    } else {
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        businessId: currentBusiness.id,
        name,
        sku,
        hsnSacCode,
        type,
        unitPrice,
        taxRate,
        description,
      };
      addProduct(newProduct);
      showToast('Product added to catalog', 'success');
    }

    setIsModalOpen(false);
  };

  const filteredProducts = currentBusinessProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.hsnSacCode && p.hsnSacCode.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = filterType === 'ALL' || p.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div id="products-catalog-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="products" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Products & Services Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Maintain line items with pre-set HSN/SAC codes, statutory tax rates, and prices for rapid invoicing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              downloadProductCsvTemplate(currentBusiness);
              showToast('Product catalog CSV template downloaded', 'success');
            }}
            title="Download standard CSV import template with sample catalog items"
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Download CSV Template</span>
          </button>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            title="Bulk import catalog products and services from a CSV spreadsheet"
            className="px-3.5 py-2.5 bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4 text-indigo-600" />
            <span>Bulk Import CSV</span>
          </button>

          <button
            onClick={openCreateModal}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Catalog Item</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by name, SKU, HSN/SAC code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {['ALL', 'SERVICE', 'GOODS'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filterType === t
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((prod) => {
          const estimatedTax = (prod.unitPrice * prod.taxRate) / 100;
          const grossEstimate = prod.unitPrice + estimatedTax;

          return (
            <div
              key={prod.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
                      {prod.type}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-1.5">{prod.name}</h3>
                    <div className="text-xs text-slate-400 font-mono">SKU: {prod.sku || 'N/A'}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(prod)}
                      title="Edit Product"
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setProductToDelete(prod)}
                      title="Delete Product"
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2">
                  {prod.description || 'Standard line item description'}
                </p>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400">HSN / SAC Code:</span>
                    <span className="font-mono font-semibold text-slate-900">{prod.hsnSacCode || 'Unassigned'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pre-Tax Unit Price:</span>
                    <span className="font-bold text-slate-900">{formatCurrency(prod.unitPrice, currentBusiness.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tax Rate:</span>
                    <span className="font-semibold text-purple-700">{prod.taxRate}% {currentBusiness.taxType}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200/80">
                    <span className="text-slate-500 font-medium">Gross Total:</span>
                    <span className="font-bold text-indigo-600">{formatCurrency(grossEstimate, currentBusiness.currency)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={productToDelete !== null}
        title="Delete Item from Catalog"
        itemName={productToDelete ? productToDelete.name : ''}
        itemDetails={
          productToDelete
            ? `Type: ${productToDelete.type} • Price: ${formatCurrency(productToDelete.unitPrice, currentBusiness.currency)} • Tax: ${productToDelete.taxRate}%`
            : undefined
        }
        onConfirm={() => {
          if (productToDelete) {
            deleteProduct(productToDelete.id);
            setProductToDelete(null);
          }
        }}
        onClose={() => setProductToDelete(null)}
        confirmButtonText="Delete Item"
      />

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editingProduct ? 'Edit Catalog Item' : 'Add Item to Catalog'}
              </h3>
              <p className="text-xs text-slate-500">
                Workspace: {currentBusiness.name}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Item Title / Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Monthly Retainer Consulting"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Item Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold"
                  >
                    <option value="SERVICE">Service (SAC Code)</option>
                    <option value="GOODS">Physical Goods (HSN Code)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">SKU / Code</label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">HSN / SAC Code</label>
                  <input
                    type="text"
                    placeholder="e.g. 998313"
                    value={hsnSacCode}
                    onChange={(e) => setHsnSacCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Pre-Tax Unit Price ({currentBusiness.currency})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Applicable {currentBusiness.taxType} Rate Slab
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

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Item Description</label>
                <textarea
                  rows={2}
                  placeholder="Detailed description inserted into customer invoices"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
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
                  {editingProduct ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk CSV Import Modal */}
      <ImportCsvModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        entityType="PRODUCTS"
      />
    </div>
  );
};
