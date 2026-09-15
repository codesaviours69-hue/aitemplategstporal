import React, { useState } from 'react';
import { useApp, AppView, CalculatorType } from '../../context/AppContext';
import { getPathFromView } from '../../utils/router';
import {
  Globe,
  ShieldAlert,
  Lock,
  Cookie,
  Send,
  CheckCircle2,
  ArrowUp,
  ShieldCheck,
  ArrowRight,
  FileText,
  HelpCircle,
  BookOpen,
  Headphones,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';

export const Footer: React.FC = () => {
  const { setCurrentView, setSelectedCalculator, setSelectedCountryCode, setIsCookieSettingsOpen, showToast } = useApp();
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleToolClick = (calc: CalculatorType) => {
    setSelectedCalculator(calc);
    setCurrentView('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCountryClick = (code: string) => {
    setSelectedCountryCode(code);
    setCurrentView('country-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setIsSubscribed(true);
    showToast('Subscribed to Global Tax Compliance Updates!', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-800/80 text-xs sm:text-sm relative overflow-hidden print:hidden">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12 relative z-10">
        
        {/* 1. TOP NEWSLETTER & COMPLIANCE BULLETIN BANNER */}
        <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900 to-purple-950/80 border border-indigo-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <span>Statutory Compliance & Policy Bulletin</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Never Miss a GST, VAT or E-Invoicing Revision
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                Get monthly statutory tax threshold alerts, e-way bill rule updates, and multi-currency invoicing best practices directly to your inbox.
              </p>
            </div>

            <div className="lg:col-span-5">
              {isSubscribed ? (
                <div className="p-4 bg-emerald-950/60 border border-emerald-500/30 rounded-2xl flex items-center gap-3 text-emerald-300 font-semibold text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>You are subscribed to Global Tax Compliance Updates!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your business email address..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="flex-1 px-4 py-3 bg-slate-900/90 border border-slate-700/80 rounded-2xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
              <div className="text-[10px] text-slate-500 mt-2 flex items-center gap-3">
                <span>🔒 Zero Spam Guarantee</span>
                <span>•</span>
                <span>Instant 1-Click Unsubscribe</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. MAIN DIRECTORY NAVIGATION GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          
          {/* Brand & Platform Column */}
          <div className="col-span-2 space-y-4">
            <button
              onClick={() => {
                setCurrentView('home');
                scrollToTop();
              }}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-800 p-1 flex items-center justify-center shadow-lg shadow-indigo-500/10 group-hover:scale-105 transition-transform shrink-0">
                <img src={`${import.meta.env.BASE_URL}logo.png`} alt="AITemplate Logo" className="w-full h-full object-contain rounded-xl" />
              </div>
              <div>
                <span className="font-extrabold text-white text-xl tracking-tight">
                  AI<span className="text-indigo-400">Template</span>
                </span>
                <span className="block text-[11px] text-slate-400 font-medium">
                  Worldwide Tax Management SaaS Platform
                </span>
              </div>
            </button>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The premier cloud infrastructure for multi-currency invoicing, precision statutory tax calculations (GST, VAT & US Sales Tax), customer ledgers, and financial liability reporting.
            </p>

            {/* Platform Badges */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 bg-slate-900/90 text-emerald-400 px-2.5 py-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  256-Bit Encrypted
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/90 text-indigo-300 px-2.5 py-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                  14+ Tax Jurisdictions
                </span>
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-2 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Floating-Point Immune Engine (v2026.1)</span>
              </div>
            </div>
          </div>

          {/* Column 1: Public Calculators */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
              <span>Tax Calculators</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'gst', label: 'GST Calculator (India)' },
                { id: 'vat', label: 'VAT Calculator (UK/EU)' },
                { id: 'sales-tax', label: 'USA Sales Tax' },
                { id: 'eway-bill', label: 'E-Way Bill Limit' },
                { id: 'salary-ctc', label: 'Salary Take-Home' },
                { id: 'export-lut', label: 'Export Zero-Tax (LUT)' },
                { id: 'crypto-tax', label: 'Crypto & Digital Tax' },
                { id: 'late-payment', label: 'Late Interest & Penalty' },
                { id: 'cagr-valuation', label: 'CAGR & Valuation' },
              ].map((tool) => (
                <li key={tool.id}>
                  <button
                    onClick={() => handleToolClick(tool.id as CalculatorType)}
                    className="text-left text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{tool.label}</span>
                  </button>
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
                    <button
                      onClick={() => handleCountryClick(code)}
                      className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-2 group p-1 -ml-1 rounded-lg hover:bg-slate-900"
                    >
                      <span className="text-base">{c.flag}</span>
                      <span className="group-hover:text-indigo-300 transition-colors font-medium">{c.name} {c.taxSystem}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Knowledge Base & Self-Service */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Knowledge Base</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => { setCurrentView('client-portal'); scrollToTop(); }}
                  className="w-full text-left p-2.5 rounded-xl bg-gradient-to-r from-indigo-950/70 to-slate-900 border border-indigo-500/30 hover:border-indigo-400 text-indigo-300 font-bold transition-all flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <span>Client Portal</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentView('guides'); scrollToTop(); }}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tax Architecture Guides</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentView('blog'); scrollToTop(); }}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>Educational Articles & Blog</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentView('faq'); scrollToTop(); }}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                  <span>Tax FAQs & Answers</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentView('support'); scrollToTop(); }}
                  className="text-left text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Headphones className="w-3.5 h-3.5 text-slate-500" />
                  <span>Support Ticket Desk</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Compliance */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Legal & Compliance</h4>
            <ul className="space-y-2 text-xs">
              {[
                { view: 'legal-privacy', label: 'Privacy Policy' },
                { view: 'legal-terms', label: 'Terms of Service' },
                { view: 'legal-disclaimer', label: 'Tax & Legal Disclaimer' },
                { view: 'legal-cookies', label: 'Cookie Policy' },
                { view: 'legal-editorial', label: 'Editorial Integrity Policy' },
              ].map((item) => (
                <li key={item.view}>
                  <a
                    href={getPathFromView(item.view as AppView)}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentView(item.view as AppView);
                      scrollToTop();
                    }}
                    className="block text-left text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              <li>
                <button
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
              Statutory Tax & Financial Calculation Notice
            </div>
            <div>
              AITemplate.in provides calculation tools, invoice templates, and estimation reporting for internal business management and informational estimation purposes only. Tax laws, rates, registration thresholds, and compliance filing mandates are subject to frequent statutory revisions. This platform is not a government tax authority and does not provide formal legal, accounting, or binding tax counsel. Always verify your statutory returns with your relevant national revenue authority or a certified tax professional.
            </div>
          </div>
        </div>

        {/* 4. BOTTOM COPYRIGHT & SYSTEM STATUS BAR */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} AITemplate.in Inc. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Worldwide GST, VAT & Sales Tax SaaS</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => { setCurrentView('about'); scrollToTop(); }}
              className="hover:text-slate-300 transition-colors"
            >
              About Us
            </button>
            <span>•</span>
            <button
              onClick={() => { setCurrentView('contact'); scrollToTop(); }}
              className="hover:text-slate-300 transition-colors"
            >
              Contact Support
            </button>
            <span>•</span>
            <button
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
