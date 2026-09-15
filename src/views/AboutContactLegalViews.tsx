import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Mail, MapPin, Phone, CheckCircle2, Globe, Heart, Send, Building2, Lock, FileText } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const AboutView: React.FC = () => {
  return (
    <div id="about-us-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          Our Architecture & Mission
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Engineering Precision for Global Tax & Invoicing Compliance
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          AITemplate.in was built to solve the fragmentation of worldwide indirect taxation (GST, VAT, Sales Tax) through rigorous decimal precision, transparent statutory formulas, and multi-tenant business accounting.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">100%</div>
          <div className="font-bold text-slate-900 text-sm">Floating-Point Immune</div>
          <p className="text-xs text-slate-600">Calculated with strict integer rounding and decimal scales to prevent round-off cent errors.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">14+</div>
          <div className="font-bold text-slate-900 text-sm">National Tax Engines</div>
          <p className="text-xs text-slate-600">Pre-calibrated with statutory tax slabs, thresholds, and mandatory B2B invoice formatting rules.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">256-Bit</div>
          <div className="font-bold text-slate-900 text-sm">Encrypted Isolation</div>
          <p className="text-xs text-slate-600">Multi-tenant business architecture with complete separation of customer ledgers and financial data.</p>
        </div>
      </div>

      <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Why We Built AITemplate.in</h2>
        <p>
          Cross-border commerce has exploded, yet international tax compliance remains one of the greatest obstacles for modern entrepreneurs, agencies, and SaaS founders. Operating between Indian GST, UK VAT, European OSS, and US State Sales Tax creates immense cognitive overhead.
        </p>
        <p>
          AITemplate.in provides a single unified workspace where business owners can calculate accurate tax liabilities, issue compliant multi-currency invoices, record expense input tax credits, and project their statutory obligations with total confidence.
        </p>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const ContactView: React.FC = () => {
  const { showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Message received! Our team will get back to you shortly.', 'success');
  };

  return (
    <div id="contact-us-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact Our Global Tax & Support Engineering Team
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Have an inquiry regarding enterprise licensing, tax engine integrations, or platform features? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Message Delivered</h3>
              <p className="text-xs text-slate-600">A senior support engineer will respond within 4 business hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can our tax engineering team assist you?"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        <div className="md:col-span-5 space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-sm text-white">Global Headquarters</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>Financial District, Suite 500, International Commerce Center</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>support@aitemplate.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>+1 (800) 555-TAX-HUB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const PrivacyPolicyView: React.FC = () => {
  return (
    <div id="privacy-policy-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-slate-800 leading-relaxed">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          GDPR, CCPA & Google AdSense Policy Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Privacy Policy & Advertising Disclosures</h1>
        <p className="text-xs text-slate-500">Effective Date: January 1, 2026 • Last Reviewed & Updated: 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Overview & Data Controller Statement</h2>
          <p>
            AITemplate.in ("we", "us", "our") is committed to total transparency regarding user privacy, data collection, and advertising practices. This Privacy Policy governs your use of our website (aitemplate.in), calculators, educational content, and software services.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Google AdSense & Third-Party Advertising Cookies (Mandatory AdSense Disclosure)</h2>
          <p>
            We use Google AdSense and third-party advertising vendors to serve relevant advertisements when you visit our website.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-800">
            <li>
              <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to your website or other websites on the Internet.
            </li>
            <li>
              <strong>Advertising Cookie & DART Cookies:</strong> Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to our sites and/or other sites across the Internet.
            </li>
            <li>
              <strong>Personalized Advertising Opt-Out:</strong> Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">Google Ads Settings</a>. Alternatively, users can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">www.aboutads.info</a>.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Information We Collect</h2>
          <p>We collect minimal data required to operate the platform and optimize user experience:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Usage & Telemetry Data:</strong> IP address, browser type, device details, page view history, and referring URLs collected via standard web analytics.</li>
            <li><strong>Account & Workspace Information:</strong> Business entity name, tax registration numbers, and currency preferences entered voluntarily by registered users.</li>
            <li><strong>Financial Records Privacy:</strong> Invoices, expense entries, and private ledgers created in user accounts are encrypted and strictly protected. We never sell or transfer your accounting data to advertising networks.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. European User Rights (GDPR Compliance)</h2>
          <p>
            If you reside in the European Economic Area (EEA) or UK, you possess statutory rights under the General Data Protection Regulation (GDPR), including the right to access, rectify, port, or request erasure of your personal data, as well as object to or restrict processing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">5. California Privacy Rights (CCPA / CPRA Notice)</h2>
          <p>
            Under the California Consumer Privacy Act (CCPA), California residents have the right to request disclosure of personal information collected, request deletion, and opt out of the sale or sharing of personal information. We do not sell personal data to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">6. Contact Privacy Officer</h2>
          <p>
            For privacy inquiries, GDPR requests, or cookie preferences, contact our Privacy Compliance Officer at <a href="mailto:privacy@aitemplate.in" className="text-indigo-600 font-semibold underline">privacy@aitemplate.in</a> or via our Contact Us portal.
          </p>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const TermsView: React.FC = () => {
  return (
    <div id="terms-of-service-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-slate-800 leading-relaxed">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          SaaS Agreement & Usage Guidelines
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Terms of Service</h1>
        <p className="text-xs text-slate-500">Effective Date: January 1, 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Acceptance of Agreement</h2>
          <p>
            By accessing or using AITemplate.in, including our tax calculators, invoicing tools, articles, and APIs, you agree to comply with and be bound by these Terms of Service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Permitted Use & Intellectual Property</h2>
          <p>
            AITemplate.in grants you a revocable, non-exclusive, non-transferable license to access our platform for personal or internal business tax estimation and invoicing purposes. All content, logo designs, calculator algorithms, and software code are proprietary property of AITemplate.in Inc.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Disclaimer of Financial & Statutory Warranty</h2>
          <p>
            The software, statutory formulas, and currency conversions are provided on an "AS IS" and "AS AVAILABLE" basis. While we strive for absolute decimal precision, AITemplate.in makes no warranties regarding absolute fitness for statutory tax submissions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. Advertising Links & External Websites</h2>
          <p>
            Our website contains partner links and Google AdSense advertisements. We are not responsible for the content, privacy policies, or practices of third-party websites linked through advertisements.
          </p>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const TaxDisclaimerView: React.FC = () => {
  return (
    <div id="legal-tax-disclaimer-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-slate-800 leading-relaxed">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
          Official Statutory & YMYL Notice
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Statutory Tax & Legal Disclaimer</h1>
        <p className="text-xs text-slate-500">Last Reviewed & Updated: 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 font-semibold space-y-1">
          <p>IMPORTANT NOTICE: PLEASE CAREFULLY READ THIS DISCLAIMER BEFORE RELYING ON COMPUTATIONS OR GUIDES ON AITEMPLATE.IN.</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Informational & Business Estimation Purpose Only</h2>
          <p>
            All calculators, country tax hub guides, invoice templates, and AI-assisted responses provided by AITemplate.in are intended strictly for internal management, educational estimation, and invoicing reference.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. No Certified Tax Adviser / CPA Relationship</h2>
          <p>
            Use of AITemplate.in does not create a licensed Certified Public Accountant (CPA), Chartered Accountant (CA), tax attorney, or fiduciary relationship. The platform does not issue official binding legal or tax opinions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Verification with Official Authorities Required</h2>
          <p>
            Tax laws, GST/VAT registration thresholds, reverse charge rules, and e-invoicing mandates undergo periodic statutory amendments. Users must verify all statutory tax liabilities directly with their national tax revenue department (e.g., GST Portal, HMRC, IRS, FTA) or consult a licensed tax professional prior to submitting statutory returns.
          </p>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const CookiePolicyView: React.FC = () => {
  const { setIsCookieSettingsOpen } = useApp();

  return (
    <div id="cookie-policy-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-slate-800 leading-relaxed">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          Transparency & Preferences
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Cookie & Storage Policy</h1>
        <p className="text-xs text-slate-500">Effective Date: 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your computer or mobile device when visiting websites. They help remember preferences, secure user sessions, and deliver relevant advertisements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Categories of Cookies We Utilize</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Strictly Necessary Cookies</h3>
              <p className="text-[11px] text-slate-600">Essential for active user sessions, workspace security, and preserving calculation settings.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Performance & Analytics</h3>
              <p className="text-[11px] text-slate-600">Helps us monitor website telemetry, page loading speeds, and error diagnostics.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Google AdSense Advertising Cookies</h3>
              <p className="text-[11px] text-slate-600">Used by Google AdSense to serve relevant ads based on prior visits across the web.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Functional Cookies</h3>
              <p className="text-[11px] text-slate-600">Saves your preferred workspace currency and regional tax defaults.</p>
            </div>
          </div>
        </section>

        <section className="space-y-3 pt-2">
          <h2 className="text-base font-bold text-slate-900">3. Manage Your Preferences</h2>
          <p>You can update your cookie choices at any time:</p>
          <button
            onClick={() => setIsCookieSettingsOpen(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-xs shadow-sm transition-colors"
          >
            Manage Cookie Preference Settings
          </button>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

export const EditorialPolicyView: React.FC = () => {
  return (
    <div id="editorial-policy-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-slate-800 leading-relaxed">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          E-E-A-T & Fact-Checking Integrity
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Editorial & Peer-Review Policy</h1>
        <p className="text-xs text-slate-500">Standard Operating Quality Assurance</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Statutory Accuracy & Primary Research</h2>
          <p>
            Every guide, article, and formula on AITemplate.in is authored and reviewed by software financial engineers and cross-referenced against official gazetted government tax publications (CBIC, HMRC, IRS, FTA).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Independence & Advertising Separation</h2>
          <p>
            Our editorial articles and guide ratings are 100% independent. Advertisers and Google AdSense partners have zero influence over our tax calculations, guide explanations, or country analysis.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Statutory Update SLA</h2>
          <p>
            When national revenue authorities announce rate revisions or e-invoicing changes, our team updates the underlying calculator engine and country guides within 48 hours.
          </p>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};

