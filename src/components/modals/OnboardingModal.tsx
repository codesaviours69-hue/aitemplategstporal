import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Globe, FileCheck, DollarSign, MapPin, Receipt, CheckCircle, ArrowRight, ArrowLeft, X } from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';
import { TaxSystemType } from '../../types';

export const OnboardingModal: React.FC = () => {
  const { isOnboardingOpen, setIsOnboardingOpen, addBusiness, setCurrentView } = useApp();

  const [step, setStep] = useState(1);
  const [countryCode, setCountryCode] = useState('IN');
  const [businessName, setBusinessName] = useState('');
  const [legalName, setLegalName] = useState('');
  const [taxRegistered, setTaxRegistered] = useState(true);
  const [taxNumber, setTaxNumber] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [prefix, setPrefix] = useState('INV');
  const [defaultTerms, setDefaultTerms] = useState('Payment due within 15 days of invoice date.');

  if (!isOnboardingOpen) return null;

  const countryConfig = COUNTRY_TAX_CONFIGS[countryCode] || COUNTRY_TAX_CONFIGS['IN'];

  const handleCountryChange = (code: string) => {
    setCountryCode(code);
    const cfg = COUNTRY_TAX_CONFIGS[code];
    if (cfg) {
      setCurrency(cfg.currency);
      if (code === 'IN') {
        setPrefix('AGT-INV');
      } else if (code === 'GB') {
        setPrefix('UK-INV');
      } else if (code === 'US') {
        setPrefix('US-INV');
      } else if (code === 'AE') {
        setPrefix('GH-TAX');
      }
    }
  };

  const handleFinish = () => {
    if (!businessName) return;

    addBusiness({
      name: businessName,
      legalName: legalName || businessName,
      country: countryCode,
      stateProvince: state,
      taxType: countryConfig.taxSystem as TaxSystemType,
      taxNumber: taxNumber || 'UNREGISTERED',
      taxRegistered,
      currency,
      email: `contact@${businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'company'}.com`,
      phone: '+1 800 555 0199',
      website: `https://${businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'company'}.com`,
      address: {
        street: street || '100 Business Parkway',
        city: city || 'Metropolis',
        state: state || 'State',
        postalCode: postalCode || '10001',
        country: countryConfig.name,
      },
      invoiceSettings: {
        prefix: prefix || 'INV',
        nextNumber: 1001,
        defaultTerms,
        defaultNotes: 'Thank you for your business. Generated via AITemplate.in.',
        bankDetails: 'Bank of Choice | Account: 000-111-222 | Swift: BANKUS33',
        accentColor: '#4f46e5',
      },
    });

    setIsOnboardingOpen(false);
    setCurrentView('dashboard');
  };

  return (
    <div id="onboarding-modal-backdrop" className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div id="onboarding-modal-content" className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Progress Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={() => setIsOnboardingOpen(false)}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            Business Workspace Setup Wizard • Step {step} of 4
          </div>
          <h2 className="text-xl font-bold text-white">
            {step === 1 && 'Select Tax Jurisdiction & Country'}
            {step === 2 && 'Business Identity & Tax Details'}
            {step === 3 && 'Operating Address & Currency'}
            {step === 4 && 'Invoice Preferences & Complete'}
          </h2>
          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-300 rounded-full"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Wizard Steps */}
        <div className="p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Choose the primary country where your legal entity is incorporated or registered for tax. This automatically configures your statutory tax engine rules (GST, VAT, or Sales Tax).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                {Object.values(COUNTRY_TAX_CONFIGS).map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleCountryChange(c.code)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      countryCode === c.code
                        ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{c.flag}</span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{c.name}</div>
                        <div className="text-xs text-slate-500">{c.taxName} ({c.standardRate}%)</div>
                      </div>
                    </div>
                    {countryCode === c.code && <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Business Trading Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Global Innovations"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Registered Legal Corporate Entity Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme Global Innovations Private Limited / LLC"
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Tax Registered Entity?</div>
                    <div className="text-xs text-slate-500">Enable if your business holds a valid {countryConfig.taxSystem} registration number.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={taxRegistered}
                    onChange={(e) => setTaxRegistered(e.target.checked)}
                    className="w-5 h-5 accent-indigo-600 rounded-sm"
                  />
                </div>

                {taxRegistered && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      {countryCode === 'IN' ? 'GSTIN (Goods & Services Tax ID)' : countryCode === 'GB' ? '9-Digit UK VAT Number' : countryCode === 'US' ? 'Federal EIN / State Sales Tax ID' : countryCode === 'AE' ? '15-Digit TRN Number' : 'Tax / VAT Registration ID'}
                    </label>
                    <input
                      type="text"
                      placeholder={countryCode === 'IN' ? 'e.g. 27AABCA1234F1Z8' : countryCode === 'GB' ? 'e.g. GB 987 6543 21' : countryCode === 'US' ? 'e.g. EIN 94-3829104' : 'e.g. 100234567800003'}
                      value={taxNumber}
                      onChange={(e) => setTaxNumber(e.target.value)}
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Default Ledger Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="INR">INR (₹) - Indian Rupee</option>
                    <option value="USD">USD ($) - US Dollar</option>
                    <option value="GBP">GBP (£) - British Pound</option>
                    <option value="EUR">EUR (€) - Euro</option>
                    <option value="AED">AED (AED) - UAE Dirham</option>
                    <option value="CAD">CAD (CA$) - Canadian Dollar</option>
                    <option value="AUD">AUD (A$) - Australian Dollar</option>
                    <option value="SGD">SGD (S$) - Singapore Dollar</option>
                    <option value="SAR">SAR (SAR) - Saudi Riyal</option>
                    <option value="NZD">NZD (NZ$) - New Zealand Dollar</option>
                    <option value="CHF">CHF (CHF) - Swiss Franc</option>
                    <option value="JPY">JPY (¥) - Japanese Yen</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    State / Province / Region
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Maharashtra, California, London"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Office Street Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Suite 400, Innovation Tower, Tech Park"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai / London"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Postal / Zip Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 400064 / EC2A 1PX"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Invoice Number Prefix
                </label>
                <input
                  type="text"
                  placeholder="e.g. INV, BILL, AGT-2026"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 font-mono focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Default Payment Terms
                </label>
                <textarea
                  rows={3}
                  value={defaultTerms}
                  onChange={(e) => setDefaultTerms(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-xs text-emerald-900">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-emerald-950">Ready to Launch Workspace</div>
                  <div className="mt-0.5">
                    Your {countryConfig.name} tax engine ({countryConfig.taxName}) is pre-calibrated. All financial data will remain strictly isolated to this business workspace.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-medium flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => {
                if (step === 2 && !businessName) {
                  alert('Please enter your business trading name.');
                  return;
                }
                setStep(step + 1);
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-md shadow-indigo-200"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-md shadow-emerald-200"
            >
              <CheckCircle className="w-4 h-4" />
              Complete & Open Workspace
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
