import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Globe,
  ArrowLeft,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Building2,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS, calculateTaxExclusive, calculateTaxInclusive } from '../utils/taxEngine';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const CountryDetailView: React.FC = () => {
  const { selectedCountryCode, setCurrentView, setSelectedCalculator, setIsOnboardingOpen } = useApp();

  const country = COUNTRY_TAX_CONFIGS[selectedCountryCode] || COUNTRY_TAX_CONFIGS['IN'];

  // Mini calculator state
  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [selectedRate, setSelectedRate] = useState<number>(country.standardRate);
  const [isInclusive, setIsInclusive] = useState<boolean>(false);

  const calcResult = isInclusive
    ? calculateTaxInclusive({ grossAmount: calcAmount, taxRate: selectedRate, countryCode: country.code })
    : calculateTaxExclusive({ netAmount: calcAmount, taxRate: selectedRate, countryCode: country.code });

  return (
    <div id="country-detail-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button */}
      <button
        onClick={() => setCurrentView('countries')}
        className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Country Directory</span>
      </button>

      {/* Header Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="text-5xl sm:text-6xl">{country.flag}</span>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {country.name}
                </h1>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {country.taxSystem}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Official Tax System: <strong className="text-slate-900">{country.taxName}</strong> • Currency: <strong className="text-slate-900">{country.currency}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setSelectedCalculator(country.code === 'IN' ? 'gst' : country.code === 'US' ? 'sales-tax' : 'vat');
                setCurrentView('tools');
              }}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all"
            >
              <Calculator className="w-4 h-4 text-indigo-600" />
              <span>{country.taxSystem} Calculator</span>
            </button>
            <button
              onClick={() => setCurrentView('invoice-new')}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Create {country.taxSystem} Invoice</span>
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
          {country.description}
        </p>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Standard Rate</div>
            <div className="text-xl font-black text-indigo-600">{country.standardRate}%</div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Registration Threshold</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{country.registrationThreshold}</div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tax Format</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900">{country.taxSystem} Structure</div>
          </div>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Default Ledger</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900">{country.currency} ISO Code</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Details + Interactive Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 Cols): Rate Tables & Invoicing Standards */}
        <div className="lg:col-span-7 space-y-6">
          {/* Statutory Rate Tiers */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Statutory Rate Structure & Slabs
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Rate Category</th>
                    <th className="p-3">Percentage</th>
                    <th className="p-3">Applicable Goods / Services</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Standard Rate</td>
                    <td className="p-3 font-bold text-indigo-600">{country.standardRate}%</td>
                    <td className="p-3 text-slate-600">Most commercial taxable goods, SaaS, professional services</td>
                  </tr>
                  {country.rates
                    .filter((r) => r !== country.standardRate)
                    .map((rate) => (
                      <tr key={rate}>
                        <td className="p-3 font-semibold text-slate-900">{rate === 0 ? 'Zero Rate / Export' : 'Reduced / Concessional Rate'}</td>
                        <td className="p-3 font-bold text-slate-700">{rate}%</td>
                        <td className="p-3 text-slate-600">
                          {rate === 0
                            ? 'Qualifying cross-border exports, B2B international supplies under LUT/Bond'
                            : 'Essential commodities, medical devices, books, public transport, selected food items'}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mandatory Invoicing Standards */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Mandatory B2B Tax Invoice Requirements
            </h3>
            <p className="text-xs text-slate-600">
              To be considered a legally compliant tax invoice in {country.name}, invoices must contain the following statutory data fields:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                `Supplier Legal Name, Trading Address & ${country.taxSystem} ID`,
                `Buyer / Customer Name, Address & Tax Number (for B2B ITC)`,
                `Unique Sequential Invoice Number & Issue Date`,
                `Precise Description of Supplies with HSN/SAC / Tariff Code`,
                `Pre-Tax Net Taxable Value per Line Item`,
                `Itemized Tax Breakdown (${country.taxName} Rate & Amount)`,
                `Total Gross Amount Payable in ${country.currency}`,
                `Reverse Charge or Export Exemption Declaration (if applicable)`,
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 Cols): Pre-Calibrated Instant Calculator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base">{country.name} Tax Estimator</h3>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">{country.currency}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Amount ({country.currency})
                </label>
                <input
                  type="number"
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tax Rate Slabs
                </label>
                <div className="flex flex-wrap gap-2">
                  {country.rates.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSelectedRate(r)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        selectedRate === r
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="font-semibold text-slate-900">Tax Mode</span>
                  <div className="text-slate-500">{isInclusive ? 'Amount includes tax' : 'Add tax to amount'}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInclusive(!isInclusive)}
                  className={`px-3 py-1 rounded-lg font-bold ${
                    isInclusive ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {isInclusive ? 'Inclusive' : 'Exclusive'}
                </button>
              </div>

              {/* Result Summary */}
              <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Net Taxable Base:</span>
                  <span className="font-semibold text-white">{country.currency} {calcResult.netAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-indigo-300">
                  <span>{country.taxName} ({selectedRate}%):</span>
                  <span className="font-semibold">{country.currency} {calcResult.taxAmount.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                  <span>Total Payable:</span>
                  <span>{country.currency} {calcResult.grossAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
