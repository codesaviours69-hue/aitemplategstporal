import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Clock, CheckCircle2, Globe, Send, BookOpen, ShieldCheck } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';

export const AboutView: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <div id="about-us-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          About AITemplate.in
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Practical Indirect Tax Tools &amp; Plain-English Compliance Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          AITemplate.in is an independent web resource and invoicing toolkit built to help small businesses, freelancers, accountants, and cross-border agencies calculate GST, VAT, and US Sales Tax accurately—without paywalls or confusing jargon.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">18 Tools</div>
          <div className="font-bold text-slate-900 text-sm">Decimal-Safe Calculators</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Built with transparent formulas and strict cent/paise decimal rounding for GST, VAT, reverse tax extraction, E-Way Bill limits, and profit margins.
          </p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">14 Countries</div>
          <div className="font-bold text-slate-900 text-sm">Country Tax Reference Hubs</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Structured rate tables, statutory registration thresholds, exemptions, and B2B invoice checklists linked to official government tax portals.
          </p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="text-2xl font-black text-indigo-600">Local-First</div>
          <div className="font-bold text-slate-900 text-sm">Browser-Private Invoicing</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Workspace invoices, customer ledgers, and expense drafts remain stored locally in your own browser storage for privacy and instant PDF generation.
          </p>
        </div>
      </div>

      <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Why We Built AITemplate.in</h2>
        <p>
          Modern freelancers, e-commerce sellers, and agencies rarely operate inside a single tax border. An Indian software studio might issue CGST/SGST bills locally, zero-rated LUT export invoices to clients in London or New York, and self-invoices under Reverse Charge for overseas SaaS subscriptions—all in the same week.
        </p>
        <p>
          Most tax information online is either buried inside dense legislative PDFs or fragmented across single-purpose calculators that hide how the math actually works. AITemplate.in combines open-formula calculators, country-by-country rate references, long-form step-by-step compliance guides, and a clean B2B invoice studio in one free, accessible platform.
        </p>

        <h2 className="text-xl font-bold text-slate-900 pt-4">Our Editorial &amp; Verification Methodology</h2>
        <p>
          Every tax rate table, HSN/SAC digit rule, and filing threshold published on AITemplate.in is cross-checked against official primary revenue portals including India&apos;s CBIC/GSTN, the UK&apos;s HMRC, the European Commission Taxation Directorate, Australia&apos;s ATO, Singapore&apos;s IRAS, Canada&apos;s CRA, and US State Departments of Revenue. When tax laws change, we update both our written guides and calculator defaults and publish our review dates openly.
        </p>
        <p>
          Learn more about how we maintain content accuracy on our{' '}
          <a
            href="/editorial-policy"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('legal-editorial');
            }}
            className="text-indigo-600 underline font-semibold"
          >
            Editorial Integrity Policy
          </a>{' '}
          page, or get in touch via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              setCurrentView('contact');
            }}
            className="text-indigo-600 underline font-semibold"
          >
            Contact Us
          </a>{' '}
          page if you spot a statutory rate update we should review.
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
    showToast('Message received! We will review your inquiry shortly.', 'success');
  };

  return (
    <div id="contact-us-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact the AITemplate.in Editorial &amp; Support Team
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Have a question about our calculators, want to suggest a new country tax guide, report a rate update, or inquire about privacy and legal compliance? Send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Message Received</h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Thank you for contacting AITemplate.in. Our team typically responds within 1–2 business days.
              </p>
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
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Inquiry Topic
                </label>
                <select className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500">
                  <option>Calculator / Feature Feedback</option>
                  <option>Tax Rate or Guide Correction</option>
                  <option>Privacy &amp; Data Inquiry</option>
                  <option>General Support</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can our team assist you?"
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
            <h2 className="font-bold text-base text-white">Direct Contact Channels</h2>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">General &amp; Editorial Support</div>
                  <a href="mailto:support@aitemplate.in" className="text-indigo-300 hover:underline">
                    support@aitemplate.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Privacy &amp; Compliance Inquiries</div>
                  <a href="mailto:privacy@aitemplate.in" className="text-indigo-300 hover:underline">
                    privacy@aitemplate.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Operating Region</div>
                  <span>India (Serving Global Businesses Online)</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Support Hours</div>
                  <span>Monday – Friday, 10:00 AM – 6:30 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 space-y-2 text-xs text-slate-700">
            <div className="font-bold text-indigo-950 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Important Note on Tax Advice</span>
            </div>
            <p className="leading-relaxed">
              We are happy to help with calculator formulas, invoice template formatting, and general educational queries. For personalized statutory tax filing or legal representation, please consult a licensed Chartered Accountant (CA) or CPA.
            </p>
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
          GDPR, CCPA &amp; Google AdSense Policy Disclosures
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Privacy Policy &amp; Advertising Disclosures</h1>
        <p className="text-xs text-slate-500">Effective Date: January 1, 2026 • Last Reviewed: August 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Overview &amp; Scope</h2>
          <p>
            AITemplate.in (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your privacy and is committed to clear transparency regarding data handling, browser storage, and third-party advertising. This Privacy Policy explains how information is collected and used when you visit <strong className="text-slate-900">https://aitemplate.in</strong>, use our tax calculators, read our educational guides, or use our local invoicing workspace.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            We use Google AdSense to help keep our educational guides, country tax references, and calculators free for everyone.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-800">
            <li>
              <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to AITemplate.in or other websites on the Internet.
            </li>
            <li>
              <strong>Google Advertising Cookies:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve ads to our visitors based on their browsing activity across this site and other websites.
            </li>
            <li>
              <strong>How to Opt Out of Personalized Ads:</strong> You may opt out of personalized advertising at any time by visiting{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">
                Google Ads Settings
              </a>
              . You can also opt out of third-party vendor cookies for personalized advertising by visiting{' '}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">
                www.aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Information We Collect &amp; Local Browser Storage</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Local Workspace Data:</strong> Invoices, customer lists, product items, and calculator inputs entered into the workspace are stored locally in your browser&apos;s <code>localStorage</code> so your drafts persist between visits. We do not sell, rent, or transfer your workspace records to advertisers.</li>
            <li><strong>Standard Server &amp; Log Data:</strong> Like most websites, hosting infrastructure may process standard technical metadata such as IP address, browser type, referring URL, and requested pages for security, uptime, and performance diagnostics.</li>
            <li><strong>Voluntary Contact Submissions:</strong> When you contact us by email or form, we use your name and email solely to respond to your inquiry.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. European Economic Area &amp; UK Rights (GDPR)</h2>
          <p>
            Visitors in the EEA and United Kingdom have rights under the General Data Protection Regulation (GDPR), including the right to access, correct, or erase personal data, restrict or object to processing, and withdraw consent for non-essential advertising or analytics cookies at any time via our Cookie Preferences control.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">5. California Privacy Rights (CCPA / CPRA)</h2>
          <p>
            California residents have the right to request disclosure of personal information collected, request deletion, and opt out of the sale or sharing of personal information. AITemplate.in does not sell personal information to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">6. Contact for Privacy Inquiries</h2>
          <p>
            For privacy questions, data deletion requests, or compliance inquiries, email us at{' '}
            <a href="mailto:privacy@aitemplate.in" className="text-indigo-600 font-semibold underline">
              privacy@aitemplate.in
            </a>{' '}
            or reach out via our Contact Us page.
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
          Website Terms &amp; Usage Guidelines
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Terms of Service</h1>
        <p className="text-xs text-slate-500">Effective Date: January 1, 2026 • Last Reviewed: August 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using AITemplate.in—including our indirect tax calculators, country guides, articles, and invoicing tools—you agree to these Terms of Service and our Privacy Policy.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Permitted Use &amp; Intellectual Property</h2>
          <p>
            AITemplate.in grants you a personal, non-exclusive, revocable license to use our free calculators, read our educational guides, and generate invoices for personal or internal business operations. Original articles, site design, and software code remain the intellectual property of AITemplate.in and may not be scraped or republished in bulk without written permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. No Warranty &amp; Educational Scope</h2>
          <p>
            All calculators, rate references, and templates are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis for informational and estimation purposes. While we strive to keep statutory rates and formulas current, AITemplate.in makes no warranty that calculations will satisfy every local regulatory filing requirement without independent professional review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">4. External Links &amp; Third-Party Advertisements</h2>
          <p>
            AITemplate.in links to official government tax portals for user verification and may display third-party advertisements served via Google AdSense. We are not responsible for the content or privacy practices of external third-party websites.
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
          Statutory &amp; Financial Information Notice
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Statutory Tax &amp; Legal Disclaimer</h1>
        <p className="text-xs text-slate-500">Last Reviewed &amp; Updated: August 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 font-semibold space-y-1">
          <p>IMPORTANT NOTICE: PLEASE READ THIS DISCLAIMER BEFORE RELYING ON COMPUTATIONS OR GUIDES ON AITEMPLATE.IN.</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Informational &amp; Estimation Purposes Only</h2>
          <p>
            All calculators, country tax hubs, educational articles, and invoice templates on AITemplate.in are designed strictly for informational research, business estimation, and internal accounting workflow support.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. No Chartered Accountant, CPA, or Legal Relationship</h2>
          <p>
            Using AITemplate.in does not create a Chartered Accountant (CA), Certified Public Accountant (CPA), tax attorney, or fiduciary client relationship. Nothing on this website constitutes binding legal, tax, or investment advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Official Revenue Authority Verification</h2>
          <p>
            Tax rates, HSN/SAC notifications, registration thresholds, and e-Invoicing rules are frequently updated by governments. Always verify official filing liabilities directly on your national revenue authority portal (such as GSTN/CBIC, HMRC, IRS/State DOR, FTA, CRA, ATO, or IRAS) or consult a qualified licensed tax professional prior to submitting statutory returns.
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
          Transparency &amp; Preferences
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Cookie &amp; Storage Policy</h1>
        <p className="text-xs text-slate-500">Effective Date: January 1, 2026 • Last Reviewed: August 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. What Are Cookies &amp; Browser Storage?</h2>
          <p>
            Cookies and local storage entries are small files saved in your browser to remember user preferences, preserve local workspace drafts, measure basic site performance, and support advertising partners such as Google AdSense.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Categories of Cookies Used</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Strictly Necessary Storage</h3>
              <p className="text-[11px] text-slate-600">Preserves your cookie consent choices and keeps local calculator/invoice workspace state functional.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Performance &amp; Diagnostics</h3>
              <p className="text-[11px] text-slate-600">Helps monitor page loading speeds, broken links, and overall usability across devices.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Google AdSense Advertising Cookies</h3>
              <p className="text-[11px] text-slate-600">Used by Google and partner networks to deliver relevant ads and limit repetitive impressions.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <h3 className="font-bold text-slate-900">Functional Preferences</h3>
              <p className="text-[11px] text-slate-600">Remembers your chosen currency and default regional tax jurisdiction.</p>
            </div>
          </div>
        </section>

        <section className="space-y-3 pt-2">
          <h2 className="text-base font-bold text-slate-900">3. Manage Your Preferences</h2>
          <p>You can update or withdraw your non-essential cookie preferences at any time:</p>
          <button
            type="button"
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
          Editorial Standards &amp; Fact-Checking
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Editorial &amp; Fact-Checking Policy</h1>
        <p className="text-xs text-slate-500">Last Reviewed: August 2026</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm text-slate-700 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">1. Primary-Source Statutory Verification</h2>
          <p>
            Every guide, worked numerical example, and calculator rule on AITemplate.in is researched and cross-checked against official government publications—including CBIC/GSTN circulars (India), HMRC VAT Notices (UK), European Commission VAT directives (EU), IRS &amp; state Department of Revenue thresholds (USA), ATO (Australia), CRA (Canada), FTA (UAE), and IRAS (Singapore).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. Editorial Independence from Advertising</h2>
          <p>
            Our guides, calculators, and statutory explanations are 100% editorially independent. Advertising networks—including Google AdSense—have zero influence over our tax rate tables, recommendations, or article topics.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">3. Corrections &amp; Ongoing Maintenance</h2>
          <p>
            Indirect tax rates, registration thresholds, and e-Invoicing mandates evolve regularly. We review our country hubs and flagship guides quarterly and publish clear &quot;Last Updated&quot; timestamps. Readers who spot an outdated threshold or mathematical issue can report it directly to{' '}
            <a href="mailto:support@aitemplate.in" className="text-indigo-600 font-semibold underline">
              support@aitemplate.in
            </a>{' '}
            for prompt review and correction.
          </p>
        </section>
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
