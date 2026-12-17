import React, { useState } from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { getPathFromView } from '../../utils/router';
import {
  Calculator,
  Globe,
  FileText,
  Search,
  Menu,
  X,
  BookOpen,
  HelpCircle,
  Newspaper,
  Info,
  Mail,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentView, setCurrentView, setIsSearchOpen } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainNavLinks: { label: string; view: AppView; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Calculators', view: 'tools', icon: Calculator },
    { label: 'Tax Guides', view: 'blog', icon: Newspaper },
    { label: 'Countries', view: 'countries', icon: Globe },
    { label: 'Frameworks', view: 'guides', icon: BookOpen },
    { label: 'FAQs', view: 'faq', icon: HelpCircle },
    { label: 'About', view: 'about', icon: Info },
    { label: 'Contact', view: 'contact', icon: Mail },
  ];

  const handleNav = (e: React.MouseEvent, view: AppView) => {
    e.preventDefault();
    setCurrentView(view);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs transition-all print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={getPathFromView('home')}
              onClick={(e) => handleNav(e, 'home')}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs p-1 flex items-center justify-center group-hover:border-indigo-300 group-hover:scale-105 transition-all shrink-0">
                <img src="/logo.png" alt="AITemplate.in Logo" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-slate-900 text-lg sm:text-2xl tracking-tight">
                  AI<span className="text-indigo-600">Template</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium hidden sm:block -mt-0.5">
                  Tax Calculators, Guides &amp; Invoicing
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links (Visible >= 1024px lg) */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
            {mainNavLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                currentView === item.view ||
                (item.view === 'blog' && currentView === 'blog-post') ||
                (item.view === 'countries' && currentView === 'country-detail');
              return (
                <a
                  key={item.label}
                  href={getPathFromView(item.view)}
                  onClick={(e) => handleNav(e, item.view)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50 border border-indigo-100 shadow-2xs'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/tools"
              onClick={(e) => handleNav(e, 'tools')}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md shadow-indigo-200 transition-all shrink-0"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Tax Tools</span>
            </a>

            <button
              type="button"
              onClick={() => setCurrentView('invoice-new')}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl transition-all shrink-0"
              title="Open Free Tax Invoice Generator"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Invoice Tool</span>
              <span className="md:hidden">Invoice</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 sm:px-3 sm:py-2 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all flex items-center gap-1.5"
              title="Search tools, countries & articles"
              aria-label="Search site"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden xl:inline text-xs font-semibold">Search</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-600" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer (< 1024px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 space-y-3 bg-white">
            <div className="grid grid-cols-2 gap-1.5">
              {mainNavLinks.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.view;
                return (
                  <a
                    key={item.label}
                    href={getPathFromView(item.view)}
                    onClick={(e) => handleNav(e, item.view)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors ${
                      isActive
                        ? 'text-indigo-600 bg-indigo-50 font-bold border border-indigo-100'
                        : 'text-slate-700 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
