import React, { useState } from 'react';
import { useApp, CalculatorType } from '../context/AppContext';
import {
  Globe,
  Calculator,
  FileText,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Plus,
  Layers,
  Percent,
  RefreshCw,
  Building2,
  DollarSign,
  Users,
  Package,
  Receipt,
  BarChart3,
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

  // Hero interactive quick calculator state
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

  const handleOpenTool = (calc: CalculatorType) => {
    setSelectedCalculator(calc);
    setCurrentView('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCountry = (code: string) => {
    setSelectedCountryCode(code);
    setCurrentView('country-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view" className="space-y-16 sm:space-y-24 py-6 sm:py-12">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Pitch (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <Globe className="w-4 h-4 text-indigo-600" />
              <span>Worldwide GST, VAT & Sales Tax Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Precision Global Tax & Multi-Currency <span className="text-indigo-600">Invoicing Suite</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
              Calculate exact statutory taxes, generate legally compliant B2B tax invoices, manage customers and catalog products, and track tax credits across 14+ international jurisdictions.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setCurrentView('invoice-new')}
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 group"
              >
                <Plus className="w-5 h-5" />
                <span>Create Tax Invoice Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentView('tools')}
                className="px-5 py-3.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold rounded-2xl text-sm sm:text-base transition-colors flex items-center gap-2 shadow-xs"
              >
                <Calculator className="w-4 h-4 text-indigo-600" />
                <span>Explore 15 Financial & Tax Calculators</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Floating-Point Error</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>14+ Statutory Country Slabs</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Instant PDF & Print Ready</span>
              </div>
            </div>
          </div>

          {/* Right Hero Live Interactive Mini-Calculator (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-800 space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Live Instant Tax Engine
                  </span>
                </div>
                <span className="text-xs font-semibold text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-lg border border-indigo-800">
                  {heroCountryConfig.taxSystem}
                </span>
              </div>

              {/* Country Picker */}
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Select Tax Jurisdiction
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { code: 'IN', label: 'India (GST)' },
                    { code: 'GB', label: 'UK (VAT)' },
                    { code: 'US', label: 'USA (Sales Tax)' },
                    { code: 'AE', label: 'UAE (VAT)' },
                  ].map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleHeroCountryChange(c.code)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                        heroCountry === c.code
                          ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                          : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Input */}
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

              {/* Slabs */}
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

              {/* Calculation Result */}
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
                {heroCountry === 'IN' && (
                  <div className="flex justify-between text-[11px] text-slate-400 pl-2">
                    <span>CGST (9%) + SGST (9%):</span>
                    <span className="text-slate-200">₹{(heroResult.taxAmount / 2).toLocaleString()} + ₹{(heroResult.taxAmount / 2).toLocaleString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-emerald-400">
                  <span>Total Payable:</span>
                  <span className="text-emerald-300 font-black">{heroCountryConfig.currency} {heroResult.grossAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleOpenTool('gst')}
                  className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Calculators</span>
                </button>
                <button
                  onClick={() => setCurrentView('invoice-new')}
                  className="py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Invoice</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic AdSense Placement Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
        <AdSenseSlot slot="home-top-responsive" format="horizontal" />
      </div>

      {/* 2. DIRECT WORKSPACE FEATURES HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
            Complete Toolkit
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Direct Access to Invoicing, CRM & Financial Tools
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Everything is accessible directly from the frontend navigation with instant calculations and offline persistence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          <div
            onClick={() => setCurrentView('invoice-new')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Tax Invoice Studio
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generate professional, tax-compliant PDF invoices with dual-tax CGST/SGST splits, RCM, and LUT exports.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
              <span>Create Invoice</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => setCurrentView('invoices')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Invoice Directory
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Manage, duplicate, record payments, share links, and print or download invoices for your clients.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
              <span>View Invoices</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => setCurrentView('customers')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Customers & CRM
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Maintain client records, GSTIN / VAT IDs, billing addresses, and track outstanding receivables.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
              <span>Manage Clients</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => setCurrentView('expenses')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <Receipt className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Expense & Tax Credit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log vendor bills, categorize deductible business costs, and automatically compute input tax credits (ITC).
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
              <span>Track Expenses</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATUTORY CALCULATOR SUITE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
            Interactive Calculators
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            9 Specialized Financial & Tax Calculators
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Standard mathematical implementations engineered for accountants, developers, and global businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 'gst' as CalculatorType, title: 'GST Calculator', desc: 'Computes intra-state 50/50 CGST+SGST split vs inter-state IGST with reverse GST calculation.', icon: Calculator },
            { id: 'vat' as CalculatorType, title: 'VAT Calculator', desc: 'Standard, reduced, and zero-rated VAT calculations for UK, EU, UAE and Saudi Arabia.', icon: Layers },
            { id: 'sales-tax' as CalculatorType, title: 'US Sales Tax', desc: 'Combines state base sales tax rates with municipal & county local surtaxes.', icon: Percent },
            { id: 'reverse' as CalculatorType, title: 'Reverse Tax Calculator', desc: 'Extracts net taxable amount and exact tax component from gross tax-inclusive invoices.', icon: RefreshCw },
            { id: 'inclusive-exclusive' as CalculatorType, title: 'Inclusive vs Exclusive', desc: 'Side-by-side pricing contrast to analyze merchant profit margins against tax liabilities.', icon: FileText },
            { id: 'discount-tax' as CalculatorType, title: 'Discount & Tax Tally', desc: 'Computes compound discounts before applying statutory indirect taxes.', icon: DollarSign },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                onClick={() => handleOpenTool(tool.id)}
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
                  <span>Calculate Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. COUNTRY DIRECTORY HIGHLIGHT */}
      <section className="bg-slate-100 py-12 sm:py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-white px-3 py-1 rounded-md border border-indigo-200">
                Global Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Country Tax Guides & Statutory Standards
              </h2>
              <p className="text-sm text-slate-700">
                Statutory rates, registration thresholds, and mandatory B2B invoicing standards.
              </p>
            </div>
            <button
              onClick={() => setCurrentView('countries')}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All 14 Jurisdictions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {['IN', 'GB', 'US', 'AE', 'CA', 'AU'].map((code) => {
              const c = COUNTRY_TAX_CONFIGS[code];
              return (
                <button
                  key={code}
                  onClick={() => handleOpenCountry(code)}
                  className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all text-center space-y-2 group"
                >
                  <span className="text-3xl block">{c.flag}</span>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-indigo-600 transition-colors">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono font-semibold">
                    {c.taxSystem} ({c.standardRate}%)
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. KNOWLEDGE BASE & BLOG SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
              Tax Knowledge
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Tax Architecture Guides
            </h2>
            <p className="text-sm text-slate-700">
              Authoritative, peer-reviewed analysis of statutory rules and compliance blueprints.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('blog')}
            className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post) => (
            <article
              key={post.id}
              onClick={() => {
                setSelectedBlogSlug(post.slug);
                setCurrentView('blog-post');
              }}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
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
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                <span>By {post.author}</span>
                <span className="font-bold text-indigo-600 flex items-center gap-1">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5.5 VERIFIED TRUST & TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TrustTestimonialsSection />
      </section>

      {/* 6. STATUTORY NOTICE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TaxDisclaimerBanner />
      </section>
    </div>
  );
};
