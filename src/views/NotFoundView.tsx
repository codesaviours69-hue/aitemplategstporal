import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Calculator, BookOpen, Globe, AlertCircle } from 'lucide-react';

export const NotFoundView: React.FC = () => {
  const { setCurrentView } = useApp();

  const go = (e: React.MouseEvent, view: 'home' | 'tools' | 'blog' | 'countries') => {
    e.preventDefault();
    setCurrentView(view);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="not-found-view" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
        <AlertCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
          404 — Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          The page you requested may have moved or the URL may contain a typo. Use the quick links below to access our calculators, tax guides, or country compliance hubs.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => go(e, 'home')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Homepage</span>
        </a>
        <a
          href="/tools"
          onClick={(e) => go(e, 'tools')}
          className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
        >
          <Calculator className="w-4 h-4 text-indigo-600" />
          <span>Tax Calculators</span>
        </a>
        <a
          href="/blog"
          onClick={(e) => go(e, 'blog')}
          className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
        >
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span>Tax Guides</span>
        </a>
        <a
          href="/countries"
          onClick={(e) => go(e, 'countries')}
          className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
        >
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>Country Hubs</span>
        </a>
      </div>
    </div>
  );
};
