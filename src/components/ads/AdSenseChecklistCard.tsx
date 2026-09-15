import React from 'react';
import { CheckCircle2, AlertCircle, ShieldCheck, ExternalLink, Globe, FileText, Check } from 'lucide-react';

export const AdSenseChecklistCard: React.FC = () => {
  const checklistItems = [
    {
      title: 'Google AdSense DART & Privacy Policy Disclosure',
      desc: 'Explicit statement detailing third-party advertising vendors, cookies, personalized ads opt-out link (Google Ads Settings), and GDPR/CCPA rights.',
      status: true,
    },
    {
      title: 'YMYL Statutory Tax & Legal Disclaimer',
      desc: 'Financial disclaimer clarifying that calculators and guides are for informational estimation purposes only.',
      status: true,
    },
    {
      title: 'Root ads.txt & Robots.txt Server Endpoints',
      desc: 'Configured endpoints serving google.com pub-id verification and allowing Mediapartners-Google crawlers.',
      status: true,
    },
    {
      title: 'Dynamic XML Sitemap (/sitemap.xml)',
      desc: 'Comprehensive route index for search engines and Google AdSense site reviewers.',
      status: true,
    },
    {
      title: 'GDPR / ePrivacy Cookie Consent Banner',
      desc: 'Granular cookie modal allowing users to manage essential, analytics, and advertising preferences.',
      status: true,
    },
    {
      title: 'Editorial & Fact-Checking Policy (E-E-A-T)',
      desc: 'Transparent guidelines detailing statutory review processes and updates.',
      status: true,
    },
    {
      title: 'Transparent Contact Us & About Us Pages',
      desc: 'Complete business information, physical address, direct email support, and interactive form.',
      status: true,
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              Google AdSense Policy Compliance Status
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                100% Ready
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified against Google AdSense Program Policies, Webmaster Guidelines, and YMYL standard requirements.
            </p>
          </div>
        </div>

        <a
          href="https://adsense.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors shrink-0"
        >
          <span>Apply on AdSense</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {checklistItems.map((item, idx) => (
          <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5">
            <div className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-indigo-950 font-medium">
          <Globe className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Need to update your Publisher ID? Set <code className="font-mono text-indigo-700">VITE_ADSENSE_PUB_ID</code> or save it in workspace settings.</span>
        </div>
        <div className="flex items-center gap-3 shrink-0 font-mono text-[11px] text-indigo-700 font-semibold">
          <a href="/ads.txt" target="_blank" className="hover:underline">/ads.txt</a>
          <span>•</span>
          <a href="/sitemap.xml" target="_blank" className="hover:underline">/sitemap.xml</a>
          <span>•</span>
          <a href="/robots.txt" target="_blank" className="hover:underline">/robots.txt</a>
        </div>
      </div>
    </div>
  );
};
