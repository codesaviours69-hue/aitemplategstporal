import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ArrowRight } from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../utils/taxEngine';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const CountriesView: React.FC = () => {
  const { setSelectedCountryCode } = useApp();
  const [filterRegion, setFilterRegion] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const countries = Object.values(COUNTRY_TAX_CONFIGS);

  const filteredCountries = countries.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.taxName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.taxSystem.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterRegion === 'ALL') return matchesSearch;
    if (filterRegion === 'ASIA') return matchesSearch && ['IN', 'SG', 'JP', 'AE', 'SA'].includes(c.code);
    if (filterRegion === 'EUROPE') return matchesSearch && ['GB', 'DE', 'FR', 'NL', 'CH'].includes(c.code);
    if (filterRegion === 'AMERICAS') return matchesSearch && ['US', 'CA'].includes(c.code);
    if (filterRegion === 'OCEANIA') return matchesSearch && ['AU', 'NZ'].includes(c.code);
    return matchesSearch;
  });

  const handleSelectCountry = (e: React.MouseEvent, code: string) => {
    e.preventDefault();
    setSelectedCountryCode(code);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div id="countries-directory-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
            Worldwide Tax Jurisdictions
          </span>
          <span className="text-xs text-slate-500 font-medium">{countries.length} Major Economies</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Global Indirect Tax Directory &amp; Invoicing Standards
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Statutory rate tables, registration thresholds, tax exemptions, official revenue authority links, and mandatory B2B invoice checklists across GST, VAT, and US Sales Tax jurisdictions.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search country, tax name, or currency..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          {[
            { id: 'ALL', label: 'All Regions' },
            { id: 'ASIA', label: 'Asia & Middle East' },
            { id: 'EUROPE', label: 'Europe & UK' },
            { id: 'AMERICAS', label: 'North America' },
            { id: 'OCEANIA', label: 'Oceania' },
          ].map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setFilterRegion(reg.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterRegion === reg.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {reg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Country Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCountries.map((c) => (
          <a
            key={c.code}
            id={`country-card-${c.code}`}
            href={`/country/${c.code.toLowerCase()}`}
            onClick={(e) => handleSelectCountry(e, c.code)}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl" aria-hidden="true">{c.flag}</span>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {c.name}
                    </h2>
                    <div className="text-xs text-slate-500 font-mono">
                      {c.code} • Currency: {c.currency}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {c.taxSystem}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Tax System:</span>
                  <span className="font-semibold text-slate-900 text-right">{c.taxName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Standard Rate:</span>
                  <span className="font-bold text-indigo-700">{c.standardRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Other Rates:</span>
                  <span className="font-medium text-slate-700">
                    {(c.rates || []).filter((r) => r !== c.standardRate).join('%, ') || 'None'}%
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 shrink-0">Threshold:</span>
                  <span className="font-medium text-slate-700 truncate max-w-[165px]">{c.registrationThreshold}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {c.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
              <span>View Full Tax Guide &amp; Calculator</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        ))}
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
