import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Cookie, ShieldCheck, Settings, X, Check } from 'lucide-react';

export const CookieConsentModal: React.FC = () => {
  const {
    isCookieBannerVisible,
    setIsCookieBannerVisible,
    isCookieSettingsOpen,
    setIsCookieSettingsOpen,
    cookieConsent,
    updateCookieConsent,
    setCurrentView,
  } = useApp();

  const [analytics, setAnalytics] = useState(cookieConsent.analytics);
  const [preferences, setPreferences] = useState(cookieConsent.preferences);
  const [advertising, setAdvertising] = useState(cookieConsent.advertising);

  const handleAcceptAll = () => {
    updateCookieConsent({
      necessary: true,
      analytics: true,
      preferences: true,
      advertising: true,
    });
  };

  const handleAcceptNecessary = () => {
    updateCookieConsent({
      necessary: true,
      analytics: false,
      preferences: false,
      advertising: false,
    });
  };

  const handleSaveCustom = () => {
    updateCookieConsent({
      necessary: true,
      analytics,
      preferences,
      advertising,
    });
  };

  return (
    <>
      {/* Bottom Floating Cookie Banner */}
      {isCookieBannerVisible && !isCookieSettingsOpen && (
        <div id="cookie-consent-banner" className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl animate-in slide-in-from-bottom duration-300">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="p-2.5 bg-indigo-600/30 text-indigo-400 rounded-xl border border-indigo-500/30 shrink-0 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">
                  Privacy & Cookie Preferences
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We use cookies and privacy-safe storage to ensure platform security, preserve calculator states, analyze anonymous usage performance, and support relevant partner content. Read our{' '}
                  <button
                    onClick={() => setCurrentView('legal-cookies')}
                    className="underline text-indigo-400 hover:text-indigo-300"
                  >
                    Cookie Policy
                  </button>{' '}
                  and{' '}
                  <button
                    onClick={() => setCurrentView('legal-privacy')}
                    className="underline text-indigo-400 hover:text-indigo-300"
                  >
                    Privacy Policy
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
              <button
                onClick={() => setIsCookieSettingsOpen(true)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Settings className="w-3.5 h-3.5" />
                Customize
              </button>
              <button
                onClick={handleAcceptNecessary}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
              >
                Essential Only
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 shadow-md shadow-indigo-900/50 transition-all flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                Accept All Cookies
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Granular Cookie Settings Modal */}
      {isCookieSettingsOpen && (
        <div id="cookie-settings-backdrop" className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div id="cookie-settings-content" className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Cookie className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Customize Cookie Consent</h3>
                  <p className="text-xs text-slate-500">Manage consent for non-essential categories</p>
                </div>
              </div>
              <button
                onClick={() => setIsCookieSettingsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Essential Cookies */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">Strictly Necessary Cookies</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Essential for secure authentication, CSRF protection, tenant workspace data isolation, and core tax calculation state.
                  </p>
                </div>
                <input type="checkbox" checked disabled className="w-4 h-4 mt-1 accent-indigo-600" />
              </div>

              {/* Functional Preferences */}
              <div className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-slate-900">Functional & Preference Cookies</span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Remembers your preferred statutory tax country, default ledger currency, invoice number prefixes, and table pagination settings.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="w-4 h-4 mt-1 accent-indigo-600 rounded-sm cursor-pointer"
                />
              </div>

              {/* Analytics */}
              <div className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-slate-900">Performance & Analytics Cookies</span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Collects aggregated, privacy-anonymized telemetry on page load speeds, calculator interaction errors, and UI performance bottlenecks.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="w-4 h-4 mt-1 accent-indigo-600 rounded-sm cursor-pointer"
                />
              </div>

              {/* Advertising */}
              <div className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-slate-900">Personalized Advertising & Partners</span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Allows non-intrusive Google AdSense and partner network integrations on public informational guide pages.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="w-4 h-4 mt-1 accent-indigo-600 rounded-sm cursor-pointer"
                />
              </div>
            </div>

            <div className="p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={handleAcceptNecessary}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                Reject All Non-Essential
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-200 transition-all"
              >
                Save My Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
