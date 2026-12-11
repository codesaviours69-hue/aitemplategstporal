import React from 'react';
import { useApp, AppView, CalculatorType } from '../../context/AppContext';
import { getPathFromView } from '../../utils/router';
import {
  ShieldAlert,
  Lock,
  Cookie,
  ArrowUp,
  ShieldCheck,
  ArrowRight,
  FileText,
  HelpCircle,
  BookOpen,
  Mail,
  Calculator,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';

export const Footer: React.FC = () => {
  const { setCurrentView, setSelectedCalculator, setSelectedCountryCode, setIsCookieSettingsOpen } = useApp();

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToolClick = (e: React.MouseEvent, calc: CalculatorType) => {
    e.preventDefault();
    setSelectedCalculator(calc);
    setCurrentView('tools');
    scrollToTop();
  };

  const handleCountryClick = (e: React.MouseEvent, code: string) => {
    e.preventDefault();
    setSelectedCountryCode(code);
    scrollToTop();
  };

  const handleViewClick = (e: React.MouseEvent, view: AppView) => {
    e.preventDefault();
    setCurrentView(view);
    scrollToTop();
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-800/80 text-xs sm:text-sm relative overflow-hidden print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12 relative z-10">
        {/* 1. QUICK RESOURCE ACCESS BANNER */}
        <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900 to-purple-950/80 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <span>Free Indirect Tax &amp; Invoicing Library</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Explore Our Tax Calculators, Country Hubs &amp; Compliance Guides
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                Access 18 free financial calculators, 14 national tax guides, and 18 worked-example articles covering GST, VAT, US Sales Tax, and B2B invoicing—no sign-up required.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href="/tools"
                onClick={(e) => handleViewClick(e, 'tools')}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs sm:text-sm transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-4 h-4" />
                <span>Tax Calculators</span>
              </a>
              <a
                href="/blog"
                onClick={(e) => handleViewClick(e, 'blog')}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs sm:text-sm border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>18 Tax Guides</span>
              </a>
              <a
                href="/countries"
                onClick={(e) => handleViewClick(e, 'countries')}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs sm:text-sm border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>14 Country Hubs</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. MAIN DIRECTORY NAVIGATION GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => handleViewClick(e, 'home')}
              className="inline-flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-800 p-1 flex items-center justify-center shadow-lg shadow-indigo-500/10 group-hover:scale-105 transition-transform shrink-0">
                <img src="/logo.png" alt="AITemplate.in Logo" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div>
                <span className="font-extrabold text-white text-xl tracking-tight">
                  AI<span className="text-indigo-400">Template</span>
                </span>
                <span className="block text-[11px] text-slate-400 font-medium">
                  Global Tax Calculators, Guides &amp; Invoicing
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Free educational guides, multi-currency B2B tax invoice tools, and decimal-safe GST, VAT, and US Sales Tax calculators covering 14 major tax jurisdictions.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="flex items-center gap-1.5 bg-slate-900/90 text-emerald-400 px-2.5 py-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Local-First Privacy
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/90 text-indigo-300 px-2.5 py-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                14 Tax Jurisdictions
              </span>
            </div>
          </div>

          {/* Column 1: Public Calculators */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Tax Calculators</h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'gst', label: 'GST Calculator (India)' },
                { id: 'vat', label: 'VAT Calculator (UK/EU)' },
                { id: 'sales-tax', label: 'US Sales Tax' },
                { id: 'reverse', label: 'Reverse Tax Extractor' },
                { id: 'eway-bill', label: 'E-Way Bill Limit' },
                { id: 'export-lut', label: 'Export Zero-Tax (LUT)' },
                { id: 'salary-ctc', label: 'Salary Take-Home' },
                { id: 'late-payment', label: 'Late Interest & Penalty' },
              ].map((tool) => (
                <li key={tool.id}>
                  <a
                    href="/tools"
                    onClick={(e) => handleToolClick(e, tool.id as CalculatorType)}
                    className="text-left text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{tool.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Country Tax Hubs */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Country Tax Hubs</h4>
            <ul className="space-y-2 text-xs">
              {['IN', 'GB', 'US', 'AE', 'CA', 'AU', 'SG'].map((code) => {
                const c = COUNTRY_TAX_CONFIGS[code];
                return (
                  <li key={code}>
                    <a
                      href={`/country/${code.toLowerCase()}`}
                      onClick={(e) => handleCountryClick(e, code)}
                      className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-2 group p-1 -ml-1 rounded-lg hover:bg-slate-900"
                    >
                      <span className="text-base" aria-hidden="true">{c.flag}</span>
                      <span className="group-hover:text-indigo-300 transition-colors font-medium">
                        {c.name} {c.taxSystem}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Knowledge Base */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Knowledge Base</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleViewClick(e, 'blog')}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tax Articles &amp; Blog</span>
                </a>
              </li>
              <li>
                <a
                  href="/guides"
                  onClick={(e) => handleViewClick(e, 'guides')}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tax Architecture Guides</span>
                </a>
              </li>
              <li>
                <a
                  href="/countries"
                  onClick={(e) => handleViewClick(e, 'countries')}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                  <span>All 14 Country Hubs</span>
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => handleViewClick(e, 'faq')}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tax FAQs &amp; Answers</span>
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleViewClick(e, 'contact')}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span>Contact Editorial Team</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Compliance */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Legal &amp; Company</h4>
            <ul className="space-y-2 text-xs">
              {[
                { view: 'about', label: 'About Us' },
                { view: 'contact', label: 'Contact Us' },
                { view: 'legal-privacy', label: 'Privacy Policy' },
                { view: 'legal-terms', label: 'Terms of Service' },
                { view: 'legal-disclaimer', label: 'Tax & Legal Disclaimer' },
                { view: 'legal-cookies', label: 'Cookie Policy' },
                { view: 'legal-editorial', label: 'Editorial Policy' },
              ].map((item) => (
                <li key={item.view}>
                  <a
                    href={getPathFromView(item.view as AppView)}
                    onClick={(e) => handleViewClick(e, item.view as AppView)}
                    className="block text-left text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              <li>
                <button
                  type="button"
                  onClick={() => setIsCookieSettingsOpen(true)}
                  className="text-left hover:text-indigo-300 transition-colors flex items-center gap-1.5 text-slate-400 pt-1"
                >
                  <Cookie className="w-3.5 h-3.5 text-amber-400" />
                  <span>Cookie Preferences</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. STATUTORY TAX NOTICE BOX */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed flex items-start gap-3.5 shadow-inner">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-amber-300 text-xs uppercase tracking-wider">
              Statutory Tax &amp; Financial Information Notice
            </div>
            <div>
              AITemplate.in provides educational guides, calculation tools, and invoice templates strictly for informational estimation and internal business management. Indirect tax laws, rates, and filing thresholds change periodically. AITemplate.in is not a government tax authority and does not provide formal legal or accounting counsel. Always verify statutory filings with your national revenue authority or a certified tax professional.
            </div>
          </div>
        </div>

        {/* 4. BOTTOM COPYRIGHT BAR */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} AITemplate.in. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Global GST, VAT &amp; Sales Tax Resource Hub</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="/about" onClick={(e) => handleViewClick(e, 'about')} className="hover:text-slate-300 transition-colors">
              About Us
            </a>
            <span>•</span>
            <a href="/contact" onClick={(e) => handleViewClick(e, 'contact')} className="hover:text-slate-300 transition-colors">
              Contact Support
            </a>
            <span>•</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-bold transition-colors bg-indigo-950/60 px-3 py-1.5 rounded-xl border border-indigo-800/60"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
