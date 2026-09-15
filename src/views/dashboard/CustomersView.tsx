import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Plus,
  Search,
  Mail,
  Phone,
  Building2,
  Trash2,
  Edit2,
  CheckCircle2,
  DollarSign,
  Globe,
  Download,
  FileText,
  FileSpreadsheet,
  Upload,
  ShieldCheck,
} from 'lucide-react';
import { formatCurrency } from '../../utils/currencies';
import { Customer } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { DeleteConfirmationModal } from '../../components/modals/DeleteConfirmationModal';
import { ImportCsvModal } from '../../components/modals/ImportCsvModal';
import { PhoneInput } from '../../components/common/PhoneInput';
import { splitPhoneNumber, combinePhoneNumber } from '../../utils/countryCodes';
import { generateCustomerStatementPDF } from '../../utils/pdfGenerator';
import { downloadCustomerCsvTemplate } from '../../utils/csvTemplates';

export const CustomersView: React.FC = () => {
  const {
    currentBusinessCustomers,
    currentBusinessInvoices,
    currentBusiness,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    setCurrentView,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneDialCode, setPhoneDialCode] = useState('+91');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [taxNumber, setTaxNumber] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState(currentBusiness.country);
  const [customerCurrency, setCustomerCurrency] = useState(currentBusiness.currency);

  const openCreateModal = () => {
    setEditingCustomer(null);
    setName('');
    setEmail('');
    const initialPhone = splitPhoneNumber('', currentBusiness.country);
    setPhoneDialCode(initialPhone.dialCode);
    setPhoneDigits('');
    setTaxNumber('');
    setStreet('');
    setCity('');
    setStateVal('');
    setPostalCode('');
    setCountry(currentBusiness.country);
    setCustomerCurrency(currentBusiness.currency);
    setIsModalOpen(true);
  };

  const openEditModal = (cust: Customer) => {
    setEditingCustomer(cust);
    setName(cust.name);
    setEmail(cust.email);
    const parsedPhone = splitPhoneNumber(
      cust.phone,
      cust.billingAddress?.country || currentBusiness.country
    );
    setPhoneDialCode(parsedPhone.dialCode);
    setPhoneDigits(parsedPhone.digits);
    setTaxNumber(cust.taxNumber || '');
    setStreet(cust.billingAddress.street);
    setCity(cust.billingAddress.city);
    setStateVal(cust.billingAddress.state || '');
    setPostalCode(cust.billingAddress.postalCode);
    setCountry(cust.billingAddress.country);
    setCustomerCurrency(cust.currency || currentBusiness.currency);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    // Validate phone number if entered
    if (phoneDigits && phoneDigits.length !== 10) {
      showToast('Phone number must be exactly 10 digits', 'error');
      return;
    }

    const fullPhone = combinePhoneNumber(phoneDialCode, phoneDigits);

    if (editingCustomer) {
      updateCustomer(editingCustomer.id, {
        name: name.trim(),
        email: email.trim(),
        phone: fullPhone,
        taxNumber: taxNumber.trim(),
        currency: customerCurrency,
        billingAddress: {
          street: street.trim(),
          city: city.trim(),
          state: stateVal.trim(),
          postalCode: postalCode.trim(),
          country: country.trim(),
        },
      });
    } else {
      const newCustomer: Customer = {
        id: `cust-${Date.now()}`,
        businessId: currentBusiness.id,
        name: name.trim(),
        email: email.trim(),
        phone: fullPhone,
        taxNumber: taxNumber.trim(),
        currency: customerCurrency,
        billingAddress: {
          street: street.trim(),
          city: city.trim(),
          state: stateVal.trim(),
          postalCode: postalCode.trim(),
          country: country.trim(),
        },
        outstandingBalance: 0,
      };
      addCustomer(newCustomer);
    }

    setIsModalOpen(false);
  };

  const filteredCustomers = currentBusinessCustomers.filter((c) => {
    return (
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.taxNumber && c.taxNumber.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div id="customers-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <WorkspaceSubNav activeTab="customers" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Customers & Clients CRM
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Store business client records, statutory tax IDs ({currentBusiness.taxType}), and track outstanding balances.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              downloadCustomerCsvTemplate(currentBusiness);
              showToast('Customer CSV template downloaded', 'success');
            }}
            title="Download standard CSV import template with sample customer records"
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Download CSV Template</span>
          </button>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            title="Bulk import existing clients from a CSV spreadsheet"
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
            <span>Add New Customer</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by customer name, email, tax ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          {filteredCustomers.length} Total Registered Customers
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((cust) => {
          const custInvoices = currentBusinessInvoices.filter((i) => i.customerName === cust.name);
          const totalInvoiced = custInvoices.reduce((sum, i) => sum + i.grandTotal, 0);
          const totalDue = custInvoices.reduce((sum, i) => sum + i.balanceDue, 0);

          return (
            <div
              key={cust.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-slate-900 text-base">{cust.name}</h3>
                    <div className="text-xs text-slate-500 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{cust.email}</span>
                      </div>
                      {cust.phone && (
                        <div className="flex items-center gap-1.5 text-slate-600 font-mono text-[11px]">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{cust.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setCurrentView('client-portal');
                        showToast(`Opened Client Portal for ${cust.name}`, 'info');
                      }}
                      title="Launch Client Invoicing Portal"
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        generateCustomerStatementPDF(cust, custInvoices, currentBusiness);
                        showToast(`Downloaded statement for ${cust.name}`, 'success');
                      }}
                      title="Export Account Statement PDF"
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => openEditModal(cust)}
                      title="Edit Customer"
                      className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setCustomerToDelete(cust)}
                      title="Delete Customer"
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Statutory Tax ID:</span>
                    <span className="font-mono font-semibold text-slate-900">{cust.taxNumber || 'None'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Location:</span>
                    <span className="font-medium text-slate-800">{cust.billingAddress.city}, {cust.billingAddress.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Invoiced:</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(totalInvoiced, cust.currency || currentBusiness.currency)}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200/80">
                    <span className="text-slate-500">Outstanding Balance:</span>
                    <span className={`font-bold ${totalDue > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {formatCurrency(totalDue, cust.currency || currentBusiness.currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 border-t border-slate-100 pt-2 flex justify-between items-center">
                <span>{custInvoices.length} Invoices</span>
                <button
                  onClick={() => setCurrentView('invoices')}
                  className="text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
                >
                  View Invoices →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={customerToDelete !== null}
        title="Delete Customer Profile"
        itemName={customerToDelete ? customerToDelete.name : ''}
        itemDetails={customerToDelete ? `Email: ${customerToDelete.email} • Tax ID: ${customerToDelete.taxNumber || 'None'}` : undefined}
        onConfirm={() => {
          if (customerToDelete) {
            deleteCustomer(customerToDelete.id);
            setCustomerToDelete(null);
          }
        }}
        onClose={() => setCustomerToDelete(null)}
        confirmButtonText="Delete Customer"
      />

      {/* Add / Edit Customer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCustomer ? 'Edit Customer Details' : 'Add New Customer'}
              </h3>
              <p className="text-xs text-slate-500">
                Workspace: {currentBusiness.name}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company / Customer Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Global Solutions Ltd"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="billing@apex.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <PhoneInput
                    dialCode={phoneDialCode}
                    onDialCodeChange={setPhoneDialCode}
                    phoneDigits={phoneDigits}
                    onPhoneDigitsChange={setPhoneDigits}
                    label="Phone Number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Customer {currentBusiness.taxType} / Tax ID
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. GSTIN, VAT, EIN"
                    value={taxNumber}
                    onChange={(e) => setTaxNumber(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Country</label>
                  <input
                    type="text"
                    placeholder="e.g. IN, GB, US"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. 100 Financial Way, Suite 400"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">State / Prov</label>
                  <input
                    type="text"
                    placeholder="State"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    placeholder="Postal Code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl font-semibold shadow-md shadow-indigo-200 cursor-pointer transition-colors"
                >
                  {editingCustomer ? 'Update Customer' : 'Save Customer'}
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
        entityType="CUSTOMERS"
      />
    </div>
  );
};
