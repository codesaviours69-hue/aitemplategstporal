import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileText,
  ExternalLink,
  ShieldAlert,
  Calendar,
  Landmark,
  BookOpen,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS, calculateTaxExclusive, calculateTaxInclusive } from '../utils/taxEngine';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const CountryDetailView: React.FC = () => {
  const { selectedCountryCode, setSelectedCountryCode, setCurrentView, setSelectedCalculator, setSelectedBlogSlug, blogPosts } = useApp();

  const country = COUNTRY_TAX_CONFIGS[selectedCountryCode] || COUNTRY_TAX_CONFIGS['IN'];

  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [selectedRate, setSelectedRate] = useState<number>(country.standardRate);
  const [isInclusive, setIsInclusive] = useState<boolean>(false);

  useEffect(() => {
    setSelectedRate(country.standardRate);
  }, [country.code, country.standardRate]);

  const calcResult = isInclusive
    ? calculateTaxInclusive({ grossAmount: calcAmount, taxRate: selectedRate, countryCode: country.code })
    : calculateTaxExclusive({ netAmount: calcAmount, taxRate: selectedRate, countryCode: country.code });

  const siblingCountries = Object.values(COUNTRY_TAX_CONFIGS)
    .filter((c) => c.code !== country.code)
    .slice(0, 6);

  const matchingPosts = blogPosts
    .filter((p) => {
      if (country.taxSystem === 'GST') return p.category === 'GST' || p.category === 'Invoicing';
      if (country.taxSystem === 'VAT') return p.category === 'VAT' || p.category === 'Compliance';
      return p.category === 'Sales Tax' || p.category === 'Invoicing';
    })
    .slice(0, 3);

  return (
    <div id="country-detail-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back link */}
      <a
        href="/countries"
        onClick={(e) => {
          e.preventDefault();
          setCurrentView('countries');
        }}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Country Directory</span>
      </a>

      {/* Header Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="text-5xl sm:text-6xl" aria-hidden="true">{country.flag}</span>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {country.name} {country.taxSystem} Guide &amp; Tax Rates
                </h1>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {country.taxSystem}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Official Tax System: <strong className="text-slate-900">{country.taxName}</strong> • Currency: <strong className="text-slate-900">{country.currency} ({country.currencySymbol})</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCalculator(country.code === 'IN' ? 'gst' : country.code === 'US' ? 'sales-tax' : 'vat');
                setCurrentView('tools');
              }}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all"
            >
              <Calculator className="w-4 h-4 text-indigo-600" />
              <span>Full {country.taxSystem} Calculator</span>
            </a>
            <button
              type="button"
              onClick={() => setCurrentView('invoice-new')}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Create {country.taxSystem} Invoice</span>
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
          {country.description}
        </p>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Standard Rate</div>
            <div className="text-2xl font-black text-indigo-600">{country.standardRate}%</div>
            <div className="text-[11px] text-slate-500">Slabs: {country.rates.join('%, ')}%</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Registration Threshold</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">{country.registrationThreshold}</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              <span>Filing Frequency</span>
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">{country.filingPeriod}</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5 text-indigo-500" />
              <span>Revenue Authority</span>
            </div>
            <a
              href={country.authorityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800 underline inline-flex items-center gap-1 leading-snug"
            >
              <span>{country.taxAuthority}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid: Country-Specific Rules + Interactive Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Core Statutory Rules for This Country */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              How {country.taxName} Works in {country.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Businesses operating in or selling into {country.name} must apply the statutory rate structure administered by{' '}
              <strong className="text-slate-900">{country.taxAuthority}</strong>. Below are the core compliance mechanics governing domestic and cross-border transactions:
            </p>
            <ul className="space-y-2.5">
              {country.rulesOverview.map((rule, idx) => (
                <li key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Statutory Rate Tiers */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              {country.name} {country.taxSystem} Rate Slabs &amp; Tiers
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Rate Category</th>
                    <th className="p-3">Rate</th>
                    <th className="p-3">Typical Scope in {country.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Standard Rate</td>
                    <td className="p-3 font-bold text-indigo-600">{country.standardRate}%</td>
                    <td className="p-3 text-slate-600">Default rate for commercial goods, B2B consulting, SaaS, and professional services</td>
                  </tr>
                  {country.rates
                    .filter((r) => r !== country.standardRate)
                    .map((rate) => (
                      <tr key={rate}>
                        <td className="p-3 font-semibold text-slate-900">
                          {rate === 0 ? 'Zero-Rated / Export' : rate > country.standardRate ? 'Higher / Luxury Tier' : 'Reduced / Concessional Tier'}
                        </td>
                        <td className="p-3 font-bold text-slate-700">{rate}%</td>
                        <td className="p-3 text-slate-600">
                          {rate === 0
                            ? `Qualifying international exports and zero-rated essential supplies under ${country.taxAuthority} rules`
                            : rate > country.standardRate
                            ? 'Specified luxury, demerit, or high-tier taxable commodities'
                            : 'Designated necessities, selected food products, transport, or concessional categories'}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Country-Specific Exemptions */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <span>Common Tax Exemptions in {country.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The following supply categories are generally exempt from {country.taxName} in {country.name} (note that input tax credits on expenses tied exclusively to exempt supplies are typically restricted):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {country.exemptions.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-amber-50/50 rounded-xl border border-amber-200/70 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* Country-Specific Mandatory Invoicing Standards */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Mandatory {country.name} Tax Invoice Checklist
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For a B2B invoice in {country.name} to remain audit-compliant and allow corporate buyers to substantiate input tax deductions, ensure every issued tax invoice includes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {country.invoiceRequirements.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-500 pt-2">
              Statutory reference last verified: {country.lastUpdated} • Official source:{' '}
              <a href={country.authorityUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-medium">
                {country.authorityUrl}
              </a>
            </div>
          </section>
        </div>

        {/* Right Column (5 Cols): Pre-Calibrated Instant Calculator */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-600" />
                <h2 className="font-bold text-slate-900 text-base">{country.name} {country.taxSystem} Estimator</h2>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">{country.currency}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  {isInclusive ? 'Gross Tax-Inclusive Amount' : 'Net Pre-Tax Amount'} ({country.currency})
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
                  Select {country.taxSystem} Rate Slab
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
                  <span className="font-semibold text-slate-900">Calculation Mode</span>
                  <div className="text-slate-500">{isInclusive ? 'Extract tax from gross total' : 'Add tax on top of net base'}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInclusive(!isInclusive)}
                  className={`px-3 py-1.5 rounded-lg font-bold ${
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
                  <span className="font-semibold text-white">
                    {country.currencySymbol}{calcResult.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-indigo-300">
                  <span>{country.taxName} ({selectedRate}%):</span>
                  <span className="font-semibold">
                    {country.currencySymbol}{calcResult.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {country.code === 'IN' && selectedRate > 0 && (
                  <div className="flex justify-between text-[11px] text-slate-400 pl-2">
                    <span>Intra-State Split (CGST {selectedRate / 2}% + SGST {selectedRate / 2}%):</span>
                    <span className="text-slate-200">
                      ₹{(calcResult.taxAmount / 2).toFixed(2)} + ₹{(calcResult.taxAmount / 2).toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-700 flex justify-between text-sm font-bold text-emerald-400">
                  <span>Total Gross Payable:</span>
                  <span>
                    {country.currencySymbol}{calcResult.grossAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-indigo-50/70 rounded-xl border border-indigo-100 text-[11px] text-slate-700 space-y-1">
                <div className="font-bold text-indigo-900">Formula Used</div>
                <p className="font-mono text-[11px]">
                  {isInclusive
                    ? `Net = Gross / (1 + ${selectedRate}/100)  |  Tax = Gross - Net`
                    : `Tax = Net × (${selectedRate}/100)  |  Gross = Net + Tax`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {matchingPosts.length > 0 && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span>Recommended {country.taxSystem} &amp; Invoicing Guides</span>
            </h2>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('blog');
              }}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {matchingPosts.map((post) => (
              <a
                key={post.id}
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedBlogSlug(post.slug);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {post.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
                </div>
                <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Explore Other Country Guides */}
      <section className="space-y-4 pt-2">
        <h2 className="text-lg font-extrabold text-slate-900">Explore Other Country Tax Hubs</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {siblingCountries.map((c) => (
            <a
              key={c.code}
              href={`/country/${c.code.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                setSelectedCountryCode(c.code);
                if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all text-center space-y-1.5 group"
            >
              <span className="text-2xl block" aria-hidden="true">{c.flag}</span>
              <div className="font-bold text-slate-900 text-xs group-hover:text-indigo-600">{c.name}</div>
              <div className="text-[11px] text-slate-500 font-mono">{c.taxSystem} ({c.standardRate}%)</div>
            </a>
          ))}
        </div>
      </section>

      <TaxDisclaimerBanner />
    </div>
  );
};
