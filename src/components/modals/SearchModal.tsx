import React, { useState, useEffect } from 'react';
import { useApp, AppView, CalculatorType } from '../../context/AppContext';
import { Search, Calculator, Globe, BookOpen, FileText, ArrowRight, X } from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    setCurrentView,
    setSelectedCalculator,
    setSelectedCountryCode,
    setSelectedBlogSlug,
    blogPosts,
    currentBusinessInvoices,
    setSelectedInvoiceId,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  // Keyboard shortcut listener (Cmd+K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const q = searchQuery.toLowerCase().trim();

  // Search Results
  const tools = [
    { id: 'gst', name: 'GST Calculator (India / Australia / Singapore / Canada)', type: 'gst' as CalculatorType, desc: 'CGST, SGST, IGST intra & inter-state split with reverse calculation' },
    { id: 'vat', name: 'VAT Calculator (UK / Europe / UAE / Saudi)', type: 'vat' as CalculatorType, desc: 'Standard, reduced, and reverse VAT calculation with net/gross breakdown' },
    { id: 'sales-tax', name: 'USA State & Local Sales Tax Calculator', type: 'sales-tax' as CalculatorType, desc: 'Combined state base + county & municipal local surtaxes' },
    { id: 'reverse', name: 'Reverse Tax Calculator (Extract Net & Tax)', type: 'reverse' as CalculatorType, desc: 'Extract original pre-tax base amount and tax paid from gross total' },
    { id: 'inclusive-exclusive', name: 'Tax Inclusive vs Exclusive Comparison', type: 'inclusive-exclusive' as CalculatorType, desc: 'Side-by-side contrast of price structures and margins' },
    { id: 'discount-tax', name: 'Discount & Tax Calculator', type: 'discount-tax' as CalculatorType, desc: 'Compound price after volume discounts and applicable statutory taxes' },
    { id: 'margin-markup', name: 'Profit Margin & Markup Tax Calculator', type: 'margin-markup' as CalculatorType, desc: 'Calculate gross & net profit margins accounting for tax liabilities' },
    { id: 'currency-tax', name: 'Multi-Currency International Tax Converter', type: 'currency-tax' as CalculatorType, desc: 'Convert foreign payments with local estimated tax obligations' },
    { id: 'invoice-calc', name: 'Invoice Multi-Item Tax Tally', type: 'invoice-calc' as CalculatorType, desc: 'Quick multi-line invoice subtotal and tax aggregator' },
  ].filter((t) => !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q));

  const countries = Object.values(COUNTRY_TAX_CONFIGS).filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.taxName.toLowerCase().includes(q)
  );

  const matchedArticles = blogPosts.filter(
    (p) => !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
  );

  const matchedInvoices = currentBusinessInvoices.filter(
    (i) => !q || i.invoiceNumber.toLowerCase().includes(q) || i.customerName.toLowerCase().includes(q)
  );

  return (
    <div id="search-modal-backdrop" className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 md:p-20 overflow-y-auto">
      <div id="search-modal-content" className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search calculators, country tax rules, articles, or invoices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full text-base sm:text-lg text-slate-900 placeholder-slate-400 bg-transparent focus:outline-hidden"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-slate-500 bg-slate-100 border border-slate-200 rounded-md font-mono">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5 divide-y divide-slate-100">
          {/* Tax Tools */}
          {tools.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">Tax Tools & Calculators</div>
              <div className="space-y-1">
                {tools.slice(0, 4).map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => {
                      setSelectedCalculator(tool.type);
                      setCurrentView('tools');
                      setIsSearchOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/70 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-100/70 text-indigo-700 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <Calculator className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900 group-hover:text-indigo-900">{tool.name}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{tool.desc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Countries */}
          {countries.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">Country Tax Systems</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {countries.slice(0, 6).map((c) => (
                  <button
                    key={c.code}
                    onClick={() => {
                      setSelectedCountryCode(c.code);
                      setCurrentView('country-detail');
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-50/70 text-left transition-colors group border border-slate-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{c.flag}</span>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{c.name}</div>
                        <div className="text-xs text-slate-500">{c.taxName} ({c.standardRate}%)</div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Blog Articles */}
          {matchedArticles.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">Tax Guides & Articles</div>
              <div className="space-y-1">
                {matchedArticles.slice(0, 3).map((art) => (
                  <button
                    key={art.id}
                    onClick={() => {
                      setSelectedBlogSlug(art.slug);
                      setCurrentView('blog-post');
                      setIsSearchOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100/70 text-amber-700 rounded-lg">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900 group-hover:text-amber-900 line-clamp-1">{art.title}</div>
                        <div className="text-xs text-slate-500">{art.category} • {art.readTime}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Invoices */}
          {matchedInvoices.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">Your Business Invoices</div>
              <div className="space-y-1">
                {matchedInvoices.slice(0, 3).map((inv) => (
                  <button
                    key={inv.id}
                    onClick={() => {
                      setSelectedInvoiceId(inv.id);
                      setCurrentView('invoice-detail');
                      setIsSearchOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100/70 text-blue-700 rounded-lg">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{inv.invoiceNumber}</div>
                        <div className="text-xs text-slate-500">{inv.customerName} • {inv.currency} {inv.grandTotal}</div>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {inv.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tools.length === 0 && countries.length === 0 && matchedArticles.length === 0 && (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <p className="text-sm">No results matching "{searchQuery}"</p>
              <p className="text-xs">Try searching for "GST", "VAT", "India", "UK", "Reverse Tax", or "Invoice".</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-4">
          <span>Global Tax Management & Calculation System</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
