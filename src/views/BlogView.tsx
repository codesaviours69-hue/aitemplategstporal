import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';
import { AdSenseSlot } from '../components/ads/AdSenseSlot';

export const BlogView: React.FC = () => {
  const { blogPosts, setSelectedBlogSlug } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['ALL', 'GST', 'VAT', 'Sales Tax', 'Invoicing', 'Compliance'];

  const filteredPosts = blogPosts.filter((p) => {
    const pCat = p.category.toLowerCase();
    const selCat = selectedCategory.toLowerCase();

    const matchesCategory =
      selectedCategory === 'ALL' ||
      pCat === selCat ||
      (selCat === 'invoicing' && (pCat === 'invoices' || pCat === 'invoicing')) ||
      (selCat === 'vat' && (pCat === 'vat' || pCat === 'tax guides' || p.tags.some((t) => t.toLowerCase() === 'vat'))) ||
      (selCat === 'compliance' && (pCat === 'compliance' || pCat === 'finance' || p.tags.some((t) => t.toLowerCase() === 'compliance')));

    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleReadPost = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    setSelectedBlogSlug(slug);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const featuredPost = blogPosts[0];

  return (
    <div id="blog-directory-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
              Tax Knowledge Hub • {blogPosts.length} In-Depth Guides
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Educational Tax Guides, Statutory Rules &amp; Invoicing Blueprints
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Practical, thoroughly researched articles covering GST mechanics, GSTR-1/3B reconciliation, UK &amp; EU VAT, US Sales Tax nexus, HSN/SAC codes, and compliant B2B invoicing.
          </p>
        </div>
      </div>

      {/* Featured Article Banner */}
      {featuredPost && selectedCategory === 'ALL' && !searchQuery && (
        <a
          id="featured-article-card"
          href={`/blog/${featuredPost.slug}`}
          onClick={(e) => handleReadPost(e, featuredPost.slug)}
          className="block bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl cursor-pointer group relative overflow-hidden transition-all hover:scale-[1.005]"
        >
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex items-center gap-3 text-xs text-indigo-300">
              <span className="bg-indigo-600 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]">
                Featured Guide
              </span>
              <span>{featuredPost.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {featuredPost.readTime}
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
              {featuredPost.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
              {featuredPost.excerpt}
            </p>

            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <div className="w-7 h-7 rounded-full bg-indigo-700 flex items-center justify-center font-bold text-[11px] text-white">
                  AT
                </div>
                <span>By {featuredPost.author}</span>
                <span>•</span>
                <span>{featuredPost.publishDate}</span>
              </div>

              <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                Read Full Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </a>
      )}

      <AdSenseSlot format="horizontal" />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search guides by title, keyword, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Grid with Crawlable Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            id={`blog-card-${post.slug}`}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-lg hover:border-indigo-300 transition-all group flex flex-col justify-between"
          >
            <a
              href={`/blog/${post.slug}`}
              onClick={(e) => handleReadPost(e, post.slug)}
              className="p-6 flex flex-col justify-between h-full"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-2">
                  {post.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>{post.publishDate}</span>
                  <span className="font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>

      <TaxDisclaimerBanner />
    </div>
  );
};
