import React, { useState } from 'react';
import { useApp, CalculatorType } from '../context/AppContext';
import {
  Globe,
  Calculator,
  FileText,
  CheckCircle2,
  ArrowRight,
  Layers,
  Percent,
  RefreshCw,
  DollarSign,
  BookOpen,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS, calculateTaxExclusive, calculateTaxInclusive } from '../utils/taxEngine';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';
import { AdSenseSlot } from '../components/ads/AdSenseSlot';
import { TrustTestimonialsSection } from '../components/common/TrustTestimonialsSection';

export const HomeView: React.FC = () => {
  const {
    setCurrentView,
    setSelectedCalculator,
    setSelectedCountryCode,
    setSelectedBlogSlug,
    blogPosts,
  } = useApp();

  const [heroAmount, setHeroAmount] = useState<number>(50000);
  const [heroCountry, setHeroCountry] = useState<string>('IN');
  const [heroRate, setHeroRate] = useState<number>(18);
  const [heroInclusive, setHeroInclusive] = useState<boolean>(false);

  const heroCountryConfig = COUNTRY_TAX_CONFIGS[heroCountry] || COUNTRY_TAX_CONFIGS['IN'];

  const heroResult = heroInclusive
    ? calculateTaxInclusive({ grossAmount: heroAmount, taxRate: heroRate, countryCode: heroCountry })
    : calculateTaxExclusive({ netAmount: heroAmount, taxRate: heroRate, countryCode: heroCountry });

  const handleHeroCountryChange = (code: string) => {
    setHeroCountry(code);
    const cfg = COUNTRY_TAX_CONFIGS[code];
    if (cfg) {
      setHeroRate(cfg.standardRate);
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenTool = (e: React.MouseEvent, calc: CalculatorType) => {
    e.preventDefault();
    setSelectedCalculator(calc);
    setCurrentView('tools');
    scrollToTop();
  };

  const handleOpenCountry = (e: React.MouseEvent, code: string) => {
    e.preventDefault();
    setSelectedCountryCode(code);
    scrollToTop();
  };

  const handleOpenBlog = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    setSelectedBlogSlug(slug);
    scrollToTop();
  };

  const referenceCountryCodes = ['IN', 'GB', 'US', 'AE', 'AU', 'SG', 'CA', 'DE'];

  return (
    <div id="home-view" className="space-y-16 sm:space-y-24 py-6 sm:py-12">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Pitch */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <Globe className="w-4 h-4 text-indigo-600" />
              <span>Worldwide GST, VAT &amp; Sales Tax Resource Hub</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Global Tax Calculators, Compliance Guides &amp; <span className="text-indigo-600">Invoicing Tools</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
              Calculate exact GST, VAT, and US Sales Tax liabilities, compare statutory registration thresholds across 14 country guides, and read {blogPosts.length} in-depth filing playbooks—free and accessible without registration.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/tools"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView('tools');
                  scrollToTop();
                }}
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 group"
              >
                <Calculator className="w-5 h-5" />
                <span>Explore 18 Tax Calculators</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView('blog');
                  scrollToTop();
                }}
                className="px-5 py-3.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold rounded-2xl text-sm sm:text-base transition-colors flex items-center gap-2 shadow-xs"
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>Read {blogPosts.length} Tax Guides</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Decimal-Safe Rounding</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>14 Country Tax Guides</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{blogPosts.length} Original Compliance Guides</span>
              </div>
            </div>
          </div>

          {/* Right Hero Live Interactive Mini-Calculator */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-800 space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Live Instant Tax Estimator
                  </span>
                </div>
                <span className="text-xs font-semibold text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-lg border border-indigo-800">
                  {heroCountryConfig.taxSystem}
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Select Tax Jurisdiction
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { code: 'IN', label: 'India' },
                    { code: 'GB', label: 'UK' },
                    { code: 'US', label: 'USA' },
                    { code: 'AE', label: 'UAE' },
                  ].map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleHeroCountryChange(c.code)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                        heroCountry === c.code
                          ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                          : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                    {heroInclusive ? 'Gross Total' : 'Net Base Amount'} ({heroCountryConfig.currency})
                  </label>
                  <button
                    type="button"
                    onClick={() => setHeroInclusive(!heroInclusive)}
                    className="text-[11px] text-indigo-300 hover:text-white font-semibold underline"
                  >
                    Switch to {heroInclusive ? 'Exclusive' : 'Inclusive'}
                  </button>
                </div>
                <input
                  type="number"
                  value={heroAmount}
                  onChange={(e) => setHeroAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-lg font-bold text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Tax Rate Slab: {heroRate}%
                </label>
                <div className="flex gap-2">
                  {heroCountryConfig.rates.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setHeroRate(r)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-colors ${
                        heroRate === r
                          ? 'bg-indigo-500 text-white border-indigo-400 font-extrabold'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Taxable Base Value:</span>
                  <span className="font-bold text-white">
                    {heroCountryConfig.currency} {heroResult.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-indigo-300">
                  <span className="font-semibold">{heroCountryConfig.taxName} ({heroRate}%):</span>
                  <span className="font-bold text-white">
                    {heroCountryConfig.currency} {heroResult.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {heroCountry === 'IN' && heroRate > 0 && (
                  <div className="flex justify-between text-[11px] text-slate-400 pl-2">
                    <span>CGST ({heroRate / 2}%) + SGST ({heroRate / 2}%):</span>
                    <span className="text-slate-200">
                      ₹{(heroResult.taxAmount / 2).toLocaleString()} + ₹{(heroResult.taxAmount / 2).toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-emerald-400">
                  <span>Total Payable:</span>
                  <span className="text-emerald-300 font-black">
                    {heroCountryConfig.currency} {heroResult.grossAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="/tools"
                  onClick={(e) => handleOpenTool(e, 'gst')}
                  className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5 text-indigo-400" />
                  <span>All Calculators</span>
                </a>
                <a
                  href="/countries"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentView('countries');
                    scrollToTop();
                  }}
                  className="py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Country Guides</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
        <AdSenseSlot format="horizontal" />
      </div>

      {/* 2. LATEST & FEATURED TAX GUIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              In-Depth Compliance Library
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured GST, VAT &amp; Invoicing Guides
            </h2>
            <p className="text-sm text-slate-700">
              Practical, worked-example playbooks covering Indian GST, GSTR-1/3B/9 reconciliation, UK/EU VAT, US Sales Tax, and export compliance.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('blog');
              scrollToTop();
            }}
            className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>Browse All {blogPosts.length} Articles</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[blogPosts[0], blogPosts[18], blogPosts[19], blogPosts[11], blogPosts[14], blogPosts[2]]
            .filter(Boolean)
            .map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all group flex flex-col justify-between"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleOpenBlog(e, post.slug)}
                  className="p-6 flex flex-col justify-between h-full"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                      <span className="font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                    <span>Updated {post.publishDate}</span>
                    <span className="font-bold text-indigo-600 flex items-center gap-1">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </a>
              </article>
            ))}
        </div>
      </section>

      {/* 3. EDUCATIONAL OVERVIEW: UNDERSTANDING GLOBAL INDIRECT TAXES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Indirect Tax Fundamentals
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              How GST, VAT, and US Sales Tax Differ for Modern Businesses
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="space-y-2 p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <h3 className="font-bold text-slate-900 text-base">Goods &amp; Services Tax (GST)</h3>
              <p>
                Used in India, Australia, Canada, Singapore, and New Zealand, GST is a multi-stage consumption tax with full Input Tax Credit (ITC) pass-through. In India&apos;s dual-GST architecture, intra-state transactions split evenly into CGST + SGST, while inter-state supplies attract IGST and international exports qualify for 0% Zero-Rated LUT treatment.
              </p>
            </div>
            <div className="space-y-2 p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <h3 className="font-bold text-slate-900 text-base">Value Added Tax (VAT)</h3>
              <p>
                Administered across the United Kingdom, European Union, UAE, Saudi Arabia, and Switzerland, VAT applies at each stage of value creation with input VAT deductions for registered businesses. Cross-border B2B services generally follow the Reverse Charge Mechanism, while B2C digital sales into Europe use the EU One-Stop-Shop (OSS).
              </p>
            </div>
            <div className="space-y-2 p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <h3 className="font-bold text-slate-900 text-base">US State &amp; Local Sales Tax</h3>
              <p>
                Unlike GST or VAT, the United States levies a single-stage retail sales tax across 45 states plus Washington, D.C. and over 11,000 local county and city districts. Out-of-state and international sellers trigger collection duties once they cross state Economic Nexus thresholds (commonly $100,000 in annual sales) or maintain warehouse inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUICK GLOBAL TAX RATES & THRESHOLDS REFERENCE TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Statutory Quick Reference
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              2026 Indirect Tax Rates &amp; Registration Thresholds
            </h2>
          </div>
          <a
            href="/countries"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('countries');
              scrollToTop();
            }}
            className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>Compare All 14 Countries</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3.5">Country</th>
                <th className="px-4 py-3.5">Tax System</th>
                <th className="px-4 py-3.5">Standard Rate</th>
                <th className="px-4 py-3.5">Registration Threshold</th>
                <th className="px-4 py-3.5">Filing Period</th>
                <th className="px-4 py-3.5 text-right">Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {referenceCountryCodes.map((code) => {
                const c = COUNTRY_TAX_CONFIGS[code];
                return (
                  <tr key={code} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-900 whitespace-nowrap">
                      <span className="mr-2" aria-hidden="true">{c.flag}</span>
                      {c.name}
                    </td>
                    <td className="px-4 py-3 font-semibold text-indigo-700">{c.taxSystem}</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{c.standardRate}%</td>
                    <td className="px-4 py-3 text-slate-600">{c.registrationThreshold}</td>
                    <td className="px-4 py-3 text-slate-600">{c.filingPeriod}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <a
                        href={`/country/${c.code.toLowerCase()}`}
                        onClick={(e) => handleOpenCountry(e, c.code)}
                        className="text-indigo-600 hover:text-indigo-800 font-bold underline"
                      >
                        View Guide
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. STATUTORY CALCULATOR SUITE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
            Interactive Calculators
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            18 Specialized Tax &amp; Business Financial Calculators
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Verify inclusive vs. exclusive prices, CGST/SGST splits, reverse tax extractions, E-Way Bill limits, profit margins, and late payment interest instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 'gst' as CalculatorType, title: 'GST Calculator (India)', desc: 'Computes intra-state 50/50 CGST+SGST split vs. inter-state IGST with instant reverse GST extraction.', icon: Calculator },
            { id: 'vat' as CalculatorType, title: 'VAT Calculator (UK / EU / UAE)', desc: 'Standard, reduced, and zero-rated VAT calculations for UK HMRC, European Union, UAE, and Saudi Arabia.', icon: Layers },
            { id: 'sales-tax' as CalculatorType, title: 'US Sales Tax Calculator', desc: 'Combines state base sales tax rates with county and municipal local surtaxes accurately.', icon: Percent },
            { id: 'reverse' as CalculatorType, title: 'Reverse Tax Extractor', desc: 'Extracts exact pre-tax base revenue and tax liability from gross tax-inclusive totals without rounding errors.', icon: RefreshCw },
            { id: 'inclusive-exclusive' as CalculatorType, title: 'Inclusive vs. Exclusive Comparison', desc: 'Side-by-side pricing breakdown comparing tax-inclusive shelf prices against tax-exclusive B2B quotes.', icon: FileText },
            { id: 'discount-tax' as CalculatorType, title: 'Discount & Tax Calculator', desc: 'Applies trade discounts before computing statutory indirect tax liabilities for compliant invoicing.', icon: DollarSign },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.id}
                href="/tools"
                onClick={(e) => handleOpenTool(e, tool.id)}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Open Calculator</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 6. COUNTRY DIRECTORY HIGHLIGHT */}
      <section className="bg-slate-100 py-12 sm:py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-white px-3 py-1 rounded-md border border-indigo-200">
                Global Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Country Tax Guides &amp; Statutory Standards
              </h2>
              <p className="text-sm text-slate-700">
                Statutory rate tables, registration thresholds, exemptions, and mandatory B2B invoicing standards across 14 economies.
              </p>
            </div>
            <a
              href="/countries"
              onClick={(e) => {
                e.preventDefault();
                setCurrentView('countries');
                scrollToTop();
              }}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All 14 Jurisdictions</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {['IN', 'GB', 'US', 'AE', 'CA', 'AU', 'SG'].map((code) => {
              const c = COUNTRY_TAX_CONFIGS[code];
              return (
                <a
                  key={code}
                  href={`/country/${code.toLowerCase()}`}
                  onClick={(e) => handleOpenCountry(e, code)}
                  className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all text-center space-y-2 group"
                >
                  <span className="text-3xl block" aria-hidden="true">{c.flag}</span>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-indigo-600 transition-colors">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono font-semibold">
                    {c.taxSystem} ({c.standardRate}%)
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PLATFORM STANDARDS & METHODOLOGY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TrustTestimonialsSection />
      </section>

      {/* 8. STATUTORY NOTICE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TaxDisclaimerBanner />
      </section>
    </div>
  );
};
