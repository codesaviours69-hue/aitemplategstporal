import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  Globe,
  BookOpen,
  LifeBuoy,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Layers,
  Save,
} from 'lucide-react';
import { COUNTRY_TAX_CONFIGS } from '../../utils/taxEngine';
import { BlogPost, TaxRule } from '../../types';

export const AdminView: React.FC = () => {
  const {
    taxRules,
    blogPosts,
    supportTickets,
    addTaxRule,
    updateTaxRule,
    deleteTaxRule,
    addBlogPost,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'rules' | 'blog' | 'tickets'>('rules');

  // Tax Rule Form State
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const [countryCode, setCountryCode] = useState('IN');
  const [taxName, setTaxName] = useState('GST');
  const [category, setCategory] = useState('SaaS & Digital Services');
  const [standardRate, setStandardRate] = useState<number>(18);
  const [threshold, setThreshold] = useState('₹2,000,000 / year');

  // Blog Post Form State
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSlug, setBlogSlug] = useState('');
  const [blogCategory, setBlogCategory] = useState('GST');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');

  const handleSaveRule = (e: React.FormEvent) => {
    e.preventDefault();
    const newRule: TaxRule = {
      id: `rule-${Date.now()}`,
      countryCode,
      taxName,
      category,
      standardRate,
      threshold,
      lastUpdated: new Date().toISOString().split('T')[0],
      sourceUrl: 'https://gst.gov.in',
    };
    addTaxRule(newRule);
    setIsRuleModalOpen(false);
    showToast('Statutory tax rule updated', 'success');
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim()) return;

    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      slug: blogSlug || blogTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: blogTitle,
      category: blogCategory,
      excerpt: blogExcerpt,
      content: blogContent,
      author: 'AITemplate.in Research Team',
      publishDate: new Date().toISOString().split('T')[0],
      readTime: '6 min read',
      tags: ['Tax', blogCategory, 'Compliance'],
    };

    addBlogPost(newPost);
    setIsBlogModalOpen(false);
    setBlogTitle('');
    setBlogSlug('');
    setBlogExcerpt('');
    setBlogContent('');
    showToast('New article published to Knowledge Base', 'success');
  };

  return (
    <div id="admin-control-view" className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-200">
              Admin & Governance
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Tax Engine Administration & CMS
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage global statutory tax rates, publish educational guides, and triage support tickets.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'rules' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Statutory Rates ({taxRules.length})
          </button>
          <button
            onClick={() => setActiveTab('blog')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'blog' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Blog Articles ({blogPosts.length})
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'tickets' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Support Tickets ({supportTickets.length})
          </button>
        </div>
      </div>

      {activeTab === 'rules' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Active Jurisdictional Tax Rules</h3>
            <button
              onClick={() => setIsRuleModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add / Override Rule</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Country</th>
                  <th className="p-3.5">Tax Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Standard Rate</th>
                  <th className="p-3.5">Registration Threshold</th>
                  <th className="p-3.5">Last Verified</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {taxRules.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="p-3.5 font-bold text-slate-900">{r.countryCode}</td>
                    <td className="p-3.5 font-semibold text-indigo-600">{r.taxName}</td>
                    <td className="p-3.5 text-slate-600">{r.category}</td>
                    <td className="p-3.5 font-bold text-purple-700">{r.standardRate}%</td>
                    <td className="p-3.5 text-slate-600">{r.threshold}</td>
                    <td className="p-3.5 text-slate-400">{r.lastUpdated}</td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => deleteTaxRule(r.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'blog' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Published Educational Guides</h3>
            <button
              onClick={() => setIsBlogModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Write Article</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
            {blogPosts.map((post) => (
              <div key={post.id} className="p-4 flex items-center justify-between hover:bg-slate-50/60">
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {post.category}
                  </span>
                  <div className="font-bold text-slate-900 text-sm mt-1">{post.title}</div>
                  <div className="text-xs text-slate-400">Published {post.publishDate} • By {post.author}</div>
                </div>
                <div className="text-xs font-mono text-slate-400">/{post.slug}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tickets' && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm">Customer Helpdesk Tickets</h3>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
            {supportTickets.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600">{t.ticketNumber}</span>
                    <span className="text-xs font-bold text-slate-900">{t.subject}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    By {t.name} ({t.email}) • {t.category}
                  </div>
                </div>
                <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Tax Rule Modal */}
      {isRuleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Add / Override Statutory Tax Rate</h3>
            </div>
            <form onSubmit={handleSaveRule} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Country Code</label>
                  <input
                    type="text"
                    required
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tax System Name</label>
                  <input
                    type="text"
                    required
                    value={taxName}
                    onChange={(e) => setTaxName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category / Line of Trade</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Standard Rate (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={standardRate}
                    onChange={(e) => setStandardRate(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Registration Threshold</label>
                  <input
                    type="text"
                    required
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRuleModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md shadow-indigo-200"
                >
                  Save Statutory Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Blog Post Modal */}
      {isBlogModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Publish Tax Guide to CMS</h3>
            </div>
            <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Navigating Reverse Charge Mechanism for Cross-Border Supplies"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold"
                  >
                    <option value="GST">GST</option>
                    <option value="VAT">VAT</option>
                    <option value="Sales Tax">Sales Tax</option>
                    <option value="Invoicing">Invoicing</option>
                    <option value="Compliance">Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Custom URL Slug</label>
                  <input
                    type="text"
                    placeholder="e.g. reverse-charge-guide"
                    value={blogSlug}
                    onChange={(e) => setBlogSlug(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Summary / Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Brief synopsis shown in directory cards"
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Markdown Article Content *</label>
                <textarea
                  rows={8}
                  required
                  placeholder="Use standard Markdown: ## Headings, lists, bold..."
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBlogModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md shadow-indigo-200"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
