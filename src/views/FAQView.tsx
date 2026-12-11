import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const FAQView: React.FC = () => {
  const { faqs, setCurrentView } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [openIds, setOpenIds] = useState<string[]>(() => faqs.map((f) => f.id));
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['ALL', 'GST', 'VAT', 'Sales Tax', 'Calculators', 'Invoicing', 'Compliance'];

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const filteredFaqs = faqs.filter((f) => {
    const matchesCategory = selectedCategory === 'ALL' || f.category === selectedCategory;
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="faq-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Knowledge Base & Support
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions on Global Tax & Invoicing
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Clear, practical answers on GST, VAT, US Sales Tax nexus, reverse tax calculation formulas, HSN/SAC invoicing rules, and compliance best practices.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search questions by topic (e.g. 'reverse tax', 'CGST split', 'GSTR-1', 'threshold')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 shadow-xs"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar justify-start sm:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              id={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleAccordion(item.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <h2 className="font-bold text-slate-900 text-sm sm:text-base">
                    {item.question}
                  </h2>
                </div>
                <div className="p-1 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              <div
                className={`px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 ${
                  isOpen ? 'block' : 'hidden'
                }`}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="py-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
            No questions match &quot;{searchQuery}&quot;.
          </div>
        )}
      </div>

      {/* Helpful Resources CTA */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-bold text-lg text-white">Have a Specific Tax or Invoicing Question?</h3>
          <p className="text-xs text-slate-300">
            Browse our in-depth tax guides or reach out to our team for help using our calculators and templates.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('blog');
            }}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-xs transition-colors"
          >
            Read Tax Guides
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('contact');
            }}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs shadow-md transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
