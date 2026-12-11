import React, { useState } from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { getPathFromView } from '../../utils/router';
import {
  Building2,
  Calculator,
  Globe,
  Plus,
  FileText,
  Users,
  Package,
  Receipt,
  BarChart3,
  Search,
  ChevronDown,
  Menu,
  X,
  BookOpen,
  HelpCircle,
  ShieldCheck,
  Newspaper,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    setIsSearchOpen,
    currentBusiness,
    businesses,
    setCurrentBusinessId,
    setIsOnboardingOpen,
    setIsComplianceWizardOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);

  // Prominent crawlable links to public high-value content & calculators
  const mainNavLinks: { label: string; view: AppView; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Calculators', view: 'tools', icon: Calculator },
    { label: 'Tax Blog', view: 'blog', icon: Newspaper },
    { label: 'Country Guides', view: 'countries', icon: Globe },
    { label: 'Frameworks', view: 'guides', icon: BookOpen },
    { label: 'FAQs', view: 'faq', icon: HelpCircle },
  ];

  const handleNav = (e: React.MouseEvent, view: AppView) => {
    e.preventDefault();
    setCurrentView(view);
    setWorkspaceMenuOpen(false);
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
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-slate-900 text-lg sm:text-2xl tracking-tight">
                    AI<span className="text-indigo-600">Template</span>
                  </span>
                </div>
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

            {/* Workspace Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  ['invoices', 'customers', 'products', 'expenses', 'reports', 'about', 'contact'].includes(currentView)
                    ? 'text-indigo-600 bg-indigo-50 border border-indigo-100'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>Workspace</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {workspaceMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsComplianceWizardOpen(true);
                      setWorkspaceMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 text-left border border-indigo-100 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    <span>Free Tax Health Check</span>
                  </button>

                  <div className="border-t border-slate-100 my-1" />

                  {[
                    { label: 'Invoices Ledger', view: 'invoices' as AppView, icon: FileText },
                    { label: 'Customers & CRM', view: 'customers' as AppView, icon: Users },
                    { label: 'Products & HSN Catalog', view: 'products' as AppView, icon: Package },
                    { label: 'Expenses & ITC', view: 'expenses' as AppView, icon: Receipt },
                    { label: 'Tax Reports', view: 'reports' as AppView, icon: BarChart3 },
                  ].map((ws) => {
                    const Icon = ws.icon;
                    return (
                      <button
                        key={ws.view}
                        type="button"
                        onClick={() => {
                          setCurrentView(ws.view);
                          setWorkspaceMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 text-left"
                      >
                        <Icon className="w-3.5 h-3.5 text-slate-400" />
                        <span>{ws.label}</span>
                      </button>
                    );
                  })}

                  <div className="border-t border-slate-100 my-1" />

                  <a
                    href="/about"
                    onClick={(e) => handleNav(e, 'about')}
                    className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 text-left"
                  >
                    <span>About AITemplate.in</span>
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => handleNav(e, 'contact')}
                    className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 text-left"
                  >
                    <span>Contact Us</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCurrentView('invoice-new')}
              className="flex items-center gap-1 sm:gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md shadow-indigo-200 transition-all shrink-0"
              title="Create a new GST/VAT/Sales Tax Invoice"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Create Invoice</span>
              <span className="sm:hidden">Invoice</span>
            </button>

            {/* Quick Country/Jurisdiction Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setBusinessMenuOpen(!businessMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors"
                title="Switch Active Tax Jurisdiction"
              >
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-slate-900 text-white font-bold text-[10px] sm:text-[11px] flex items-center justify-center">
                  {currentBusiness.country}
                </span>
                <span className="hidden sm:inline font-bold text-slate-900">
                  {currentBusiness.taxType}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {businessMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Select Active Tax Profile
                  </div>
                  <div className="space-y-1">
                    {businesses.map((biz) => (
                      <button
                        key={biz.id}
                        type="button"
                        onClick={() => {
                          setCurrentBusinessId(biz.id);
                          setBusinessMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-colors ${
                          biz.id === currentBusiness.id
                            ? 'bg-indigo-50 text-indigo-900 font-bold border border-indigo-100'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-slate-200 text-slate-900 font-bold flex items-center justify-center text-[10px]">
                            {biz.country}
                          </span>
                          <div>
                            <div className="font-semibold text-slate-900 truncate max-w-[130px]">{biz.name}</div>
                            <div className="text-[10px] text-slate-500">{biz.currency} Currency</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md uppercase">
                          {biz.taxType}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 mt-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBusinessMenuOpen(false);
                        setIsOnboardingOpen(true);
                      }}
                      className="w-full flex items-center justify-center gap-2 p-2 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>+ Create Custom Tax Profile</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Global Search Button */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 sm:px-3 sm:py-2 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all flex items-center gap-1.5"
              title="Search tools, countries & articles"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden md:inline text-xs font-semibold">Search</span>
            </button>

            {/* Mobile / Tablet Hamburger Toggle (< 1024px lg) */}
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
          <div className="lg:hidden py-4 border-t border-slate-200 space-y-4 bg-white">
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Calculators &amp; Knowledge Base
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: 'Tax Calculators', view: 'tools' as AppView, icon: Calculator },
                  { label: 'Tax Blog', view: 'blog' as AppView, icon: Newspaper },
                  { label: 'Country Guides', view: 'countries' as AppView, icon: Globe },
                  { label: 'Frameworks', view: 'guides' as AppView, icon: BookOpen },
                  { label: 'Tax FAQs', view: 'faq' as AppView, icon: HelpCircle },
                  { label: 'About Us', view: 'about' as AppView, icon: ShieldCheck },
                ].map((item) => {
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

            <div className="border-t border-slate-100 pt-3">
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Invoicing Workspace
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: 'Invoices', view: 'invoices' as AppView, icon: FileText },
                  { label: 'Customers', view: 'customers' as AppView, icon: Users },
                  { label: 'Products', view: 'products' as AppView, icon: Package },
                  { label: 'Expenses', view: 'expenses' as AppView, icon: Receipt },
                  { label: 'Reports', view: 'reports' as AppView, icon: BarChart3 },
                  { label: 'Contact Us', view: 'contact' as AppView, icon: HelpCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setCurrentView(item.view);
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-700 bg-slate-50 hover:bg-slate-100"
                    >
                      <Icon className="w-4 h-4 text-slate-500" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
