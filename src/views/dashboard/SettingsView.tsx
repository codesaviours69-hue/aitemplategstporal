import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  Lock,
  FileText,
  CreditCard,
  CheckCircle2,
  Save,
  Globe,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';
import { SUPPORTED_CURRENCIES } from '../../utils/currencies';
import { Business } from '../../types';
import { WorkspaceSubNav } from '../../components/common/WorkspaceSubNav';
import { PhoneInput } from '../../components/common/PhoneInput';
import { splitPhoneNumber, combinePhoneNumber } from '../../utils/countryCodes';

export const SettingsView: React.FC = () => {
  const {
    currentBusiness,
    updateBusiness,
    showToast,
    currentUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'tax' | 'invoice' | 'bank' | 'security'>('profile');

  // Profile Form
  const [name, setName] = useState(currentBusiness.name);
  const [legalName, setLegalName] = useState(currentBusiness.legalName || currentBusiness.name);
  const [email, setEmail] = useState(currentBusiness.email || '');
  const initialBusinessPhone = splitPhoneNumber(currentBusiness.phone, currentBusiness.country);
  const [phoneDialCode, setPhoneDialCode] = useState(initialBusinessPhone.dialCode);
  const [phoneDigits, setPhoneDigits] = useState(initialBusinessPhone.digits);
  const [website, setWebsite] = useState(currentBusiness.website || 'https://aitemplate.in');
  const [street, setStreet] = useState(currentBusiness.address.street);
  const [city, setCity] = useState(currentBusiness.address.city);
  const [stateVal, setStateVal] = useState(currentBusiness.address.state || '');
  const [postalCode, setPostalCode] = useState(currentBusiness.address.postalCode);
  const [country, setCountry] = useState(currentBusiness.country);

  // Tax Configuration
  const [taxNumber, setTaxNumber] = useState(currentBusiness.taxNumber || '');
  const [taxType, setTaxType] = useState(currentBusiness.taxType);
  const [currency, setCurrency] = useState(currentBusiness.currency);

  // Invoice Preferences
  const [invoicePrefix, setInvoicePrefix] = useState(currentBusiness.invoicePrefix || 'INV-');
  const [nextInvoiceNumber, setNextInvoiceNumber] = useState(currentBusiness.nextInvoiceNumber || 1001);

  // Bank Info
  const [bankName, setBankName] = useState(currentBusiness.bankDetails?.bankName || 'Standard Chartered Bank');
  const [accountName, setAccountName] = useState(currentBusiness.bankDetails?.accountName || currentBusiness.name);
  const [accountNumber, setAccountNumber] = useState(currentBusiness.bankDetails?.accountNumber || '990123847291');
  const [ifscOrSwift, setIfscOrSwift] = useState(currentBusiness.bankDetails?.ifscOrSwift || 'SCBL0001092');

  // Security (2FA)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(currentBusiness.twoFactorEnabled || false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();

    if (phoneDigits && phoneDigits.length !== 10) {
      showToast('Phone number must be exactly 10 digits', 'error');
      return;
    }

    const fullPhone = combinePhoneNumber(phoneDialCode, phoneDigits);

    updateBusiness(currentBusiness.id, {
      name,
      legalName,
      email,
      phone: fullPhone,
      website,
      country,
      currency,
      taxNumber,
      taxType,
      invoicePrefix,
      nextInvoiceNumber,
      twoFactorEnabled,
      address: {
        street,
        city,
        state: stateVal,
        postalCode,
        country,
      },
      bankDetails: {
        bankName,
        accountName,
        accountNumber,
        ifscOrSwift,
      },
    });
    showToast('Workspace settings saved successfully', 'success');
  };

  return (
    <div id="settings-view" className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      <WorkspaceSubNav activeTab="settings" />

      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Workspace Settings & Compliance
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Configure business legal entity details, statutory tax IDs, invoice templates, and banking.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200">
        {[
          { id: 'profile' as const, label: 'Entity Profile', icon: Building2 },
          { id: 'tax' as const, label: 'Tax & Currency', icon: Globe },
          { id: 'invoice' as const, label: 'Invoice Defaults', icon: FileText },
          { id: 'bank' as const, label: 'Banking & Payouts', icon: CreditCard },
          { id: 'security' as const, label: '2FA & Security', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        {activeTab === 'profile' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Legal Business Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Trading Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Registered Legal Entity Name</label>
                <input
                  type="text"
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Business Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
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
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Website URL</label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Principal Place of Business Street</label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">State / Province</label>
                <input
                  type="text"
                  value={stateVal}
                  onChange={(e) => setStateVal(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tax' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Statutory Tax Registration & Default Ledger
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tax Identification Number ({taxType}) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 24AAAAA0000A1Z5, GB999999973"
                  value={taxNumber}
                  onChange={(e) => setTaxNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tax System Structure</label>
                <select
                  value={taxType}
                  onChange={(e) => setTaxType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                >
                  <option value="GST">GST (Goods & Services Tax)</option>
                  <option value="VAT">VAT (Value Added Tax)</option>
                  <option value="SALES_TAX">US Sales Tax</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Base Ledger Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                {SUPPORTED_CURRENCIES.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.code} - {curr.name} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === 'invoice' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Invoice Formatting & Sequences
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Invoice Number Prefix</label>
                <input
                  type="text"
                  value={invoicePrefix}
                  onChange={(e) => setInvoicePrefix(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Next Sequence Number</label>
                <input
                  type="number"
                  value={nextInvoiceNumber}
                  onChange={(e) => setNextInvoiceNumber(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bank' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Bank Account & Wire Transfer Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bank Name</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Beneficiary Account Name</label>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Account Number / IBAN</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-900"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">IFSC / SWIFT / BIC Code</label>
                <input
                  type="text"
                  value={ifscOrSwift}
                  onChange={(e) => setIfscOrSwift(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-5 text-xs">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              Authentication Security & Two-Factor (2FA)
            </h3>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Two-Factor Authentication (2FA)</div>
                  <p className="text-slate-500 text-[11px]">Require authenticator code upon signing in</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={twoFactorEnabled}
                onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                className="w-5 h-5 text-indigo-600 rounded-md border-slate-300 focus:ring-indigo-500"
              />
            </div>
          </div>
        )}

        {/* Submit */}
        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Workspace Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
