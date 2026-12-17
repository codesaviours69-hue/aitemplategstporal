import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ArrowRight, Clock, Share2, Tag, CheckCircle2, ListOrdered, ExternalLink } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';
import { AdSenseSlot } from '../components/ads/AdSenseSlot';

// Inline Markdown Parser for links ([text](url)), bold (**), italic (*), inline code (`), and formulas ($)
const parseInlineMarkdown = (
  text: string,
  onInternalNav?: (path: string) => void
): React.ReactNode => {
  if (!text) return null;

  const regex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*(.*?)\*\*|`([^`]+)`|\*([^*]+)\*|\$([^$]+)\$)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const href = match[3];
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      parts.push(
        <a
          key={`a-${keyIdx++}`}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={
            !isExternal && onInternalNav
              ? (e) => {
                  e.preventDefault();
                  onInternalNav(href);
                }
              : undefined
          }
          className="text-indigo-600 hover:text-indigo-800 underline font-semibold"
        >
          {label}
        </a>
      );
    } else if (match[4] !== undefined) {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-slate-900">
          {match[4]}
        </strong>
      );
    } else if (match[5] !== undefined) {
      parts.push(
        <code key={`c-${keyIdx++}`} className="px-1.5 py-0.5 bg-slate-100 text-indigo-700 font-mono text-xs rounded border border-slate-200">
          {match[5]}
        </code>
      );
    } else if (match[6] !== undefined) {
      parts.push(
        <em key={`i-${keyIdx++}`} className="italic text-slate-800">
          {match[6]}
        </em>
      );
    } else if (match[7] !== undefined) {
      parts.push(
        <span key={`m-${keyIdx++}`} className="font-mono text-indigo-900 bg-indigo-50/80 px-1.5 py-0.5 rounded font-semibold text-xs border border-indigo-100">
          {match[7].replace(/\\times/g, '×').replace(/\\%/g, '%')}
        </span>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

function extractHeadings(content: string): { id: string; text: string }[] {
  const blocks = content.trim().split(/\n\s*\n/);
  const headings: { id: string; text: string }[] = [];
  blocks.forEach((raw, idx) => {
    const block = raw.trim();
    if (block.startsWith('## ') || block.startsWith('### ')) {
      const clean = block.replace(/^#{2,3}\s+/, '').replace(/[*`]/g, '');
      headings.push({ id: `section-${idx}`, text: clean });
    }
  });
  return headings;
}

const ArticleVisualDiagram: React.FC<{ category: string; title: string }> = ({ category, title }) => {
  const isVat = category === 'VAT';
  const isSalesTax = category === 'Sales Tax';
  const isInvoicing = category === 'Invoicing';

  const steps = isVat
    ? [
        { label: '1. Buyer Check', sub: 'B2C vs. Verified VAT ID' },
        { label: '2. Tax Rule', sub: 'Local VAT vs. Reverse Charge' },
        { label: '3. Reporting', sub: 'EU OSS / HMRC MTD Return' },
      ]
    : isSalesTax
    ? [
        { label: '1. Nexus Trigger', sub: 'Physical or $100k+ Sales' },
        { label: '2. Sourcing Rate', sub: 'State + County + City' },
        { label: '3. Remittance', sub: 'Permit Filing / Marketplace' },
      ]
    : isInvoicing
    ? [
        { label: '1. Mandatory IDs', sub: 'Sequential # + Tax IDs' },
        { label: '2. Tax Split', sub: 'Net + Rate + Tax + FX' },
        { label: '3. Settlement', sub: 'Net Terms + Credit Notes' },
      ]
    : [
        { label: '1. Supply Type', sub: 'Intra-State vs. Inter / Export' },
        { label: '2. Tax Engine', sub: 'CGST+SGST / IGST / 0% LUT' },
        { label: '3. Return Match', sub: 'GSTR-1 ↔ GSTR-2B ↔ 3B' },
      ];

  return (
    <figure className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold uppercase tracking-wider text-indigo-300">{category} Workflow Overview</span>
        <span className="text-slate-400 hidden sm:inline truncate max-w-md">{title}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {steps.map((s, idx) => (
          <div key={idx} className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5 space-y-1">
            <div className="text-xs font-extrabold text-indigo-300">{s.label}</div>
            <div className="text-xs sm:text-sm font-semibold text-white">{s.sub}</div>
          </div>
        ))}
      </div>
    </figure>
  );
};

// Rich Markdown Block Renderer Component
const MarkdownContentRenderer: React.FC<{ content: string; onInternalNav: (path: string) => void }> = ({
  content,
  onInternalNav,
}) => {
  const blocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="prose prose-slate max-w-none space-y-6 text-slate-800 leading-relaxed text-sm sm:text-base">
      {blocks.map((rawBlock, blockIdx) => {
        const block = rawBlock.trim();
        if (!block) return null;

        if (block === '---' || block === '***') {
          return <hr key={blockIdx} className="my-8 border-slate-200" />;
        }

        if (block.startsWith('## ')) {
          return (
            <h2
              id={`section-${blockIdx}`}
              key={blockIdx}
              className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-10 mb-4 border-b border-slate-200 pb-2 scroll-mt-24"
            >
              {parseInlineMarkdown(block.replace(/^##\s+/, ''), onInternalNav)}
            </h2>
          );
        }

        if (block.startsWith('### ')) {
          return (
            <h2
              id={`section-${blockIdx}`}
              key={blockIdx}
              className="text-lg sm:text-xl font-bold text-slate-900 mt-8 mb-3 flex items-center gap-2 scroll-mt-24"
            >
              {parseInlineMarkdown(block.replace(/^###\s+/, ''), onInternalNav)}
            </h2>
          );
        }

        if (block.startsWith('#### ')) {
          return (
            <h3 key={blockIdx} className="text-base sm:text-lg font-bold text-slate-900 mt-6 mb-2">
              {parseInlineMarkdown(block.replace(/^####\s+/, ''), onInternalNav)}
            </h3>
          );
        }

        if (block.startsWith('> ')) {
          const quoteText = block
            .split('\n')
            .map((l) => l.replace(/^>\s*/, ''))
            .join(' ');
          return (
            <blockquote key={blockIdx} className="p-4 my-4 bg-indigo-50/80 border-l-4 border-indigo-600 rounded-r-2xl text-slate-800 text-xs sm:text-sm italic shadow-xs">
              {parseInlineMarkdown(quoteText, onInternalNav)}
            </blockquote>
          );
        }

        if (block.startsWith('|')) {
          const lines = block.split('\n').filter((l) => l.trim().startsWith('|'));
          if (lines.length >= 2) {
            const headerCells = lines[0]
              .split('|')
              .map((c) => c.trim())
              .filter((_, i, a) => i > 0 && i < a.length - 1);
            const dataLines = lines.slice(1).filter((l) => !/^\|[\s\-:|]+\|$/.test(l.trim()));
            const rows = dataLines.map((line) =>
              line
                .split('|')
                .map((c) => c.trim())
                .filter((_, i, a) => i > 0 && i < a.length - 1)
            );

            return (
              <div key={blockIdx} className="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-xs">
                <table className="w-full text-xs sm:text-sm text-left border-collapse bg-white">
                  <thead className="bg-slate-100 text-slate-900 font-semibold border-b border-slate-200">
                    <tr>
                      {headerCells.map((h, i) => (
                        <th key={i} className="px-4 py-3 border-r last:border-r-0 border-slate-200 bg-slate-100 font-bold text-slate-900">
                          {parseInlineMarkdown(h, onInternalNav)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 border-r last:border-r-0 border-slate-200 text-slate-700">
                            {parseInlineMarkdown(cell, onInternalNav)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
        }

        const lines = block.split('\n');
        const isOrderedList = /^\d+\.\s/.test(lines[0].trim());
        const isUnorderedList = /^[\-\*]\s/.test(lines[0].trim());

        if (isOrderedList || isUnorderedList) {
          const listItems: { text: string; subItems: string[] }[] = [];
          let currentItem: { text: string; subItems: string[] } | null = null;

          lines.forEach((line) => {
            const isIndented = /^\s{2,}[-*]\s/.test(line);
            const trimmed = line.trim();
            if (isIndented && currentItem) {
              currentItem.subItems.push(trimmed.replace(/^[\-\*]\s+/, ''));
            } else if (/^(\d+\.|[\-\*])\s/.test(trimmed)) {
              if (currentItem) listItems.push(currentItem);
              const cleanText = trimmed.replace(/^(\d+\.|[\-\*])\s+/, '');
              currentItem = { text: cleanText, subItems: [] };
            } else if (currentItem) {
              currentItem.text += ' ' + trimmed;
            }
          });
          if (currentItem) listItems.push(currentItem);

          if (isOrderedList) {
            return (
              <ol key={blockIdx} className="space-y-3 my-4 pl-6 list-decimal text-slate-700 font-medium">
                {listItems.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span>{parseInlineMarkdown(item.text, onInternalNav)}</span>
                    {item.subItems.length > 0 && (
                      <ul className="mt-2 space-y-1.5 pl-5 list-disc text-slate-600 font-normal">
                        {item.subItems.map((sub, sIdx) => (
                          <li key={sIdx}>{parseInlineMarkdown(sub, onInternalNav)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            );
          } else {
            return (
              <ul key={blockIdx} className="space-y-2.5 my-4 pl-6 list-disc text-slate-700">
                {listItems.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span>{parseInlineMarkdown(item.text, onInternalNav)}</span>
                    {item.subItems.length > 0 && (
                      <ul className="mt-2 space-y-1.5 pl-5 list-circle text-slate-600 font-normal">
                        {item.subItems.map((sub, sIdx) => (
                          <li key={sIdx}>{parseInlineMarkdown(sub, onInternalNav)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          }
        }

        return (
          <React.Fragment key={blockIdx}>
            <p className="text-slate-700 leading-relaxed my-4 text-sm sm:text-base">
              {parseInlineMarkdown(block, onInternalNav)}
            </p>
            {blockIdx === 2 && (
              <div className="my-6">
                <AdSenseSlot format="fluid" label="Advertisement" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const BlogPostView: React.FC = () => {
  const { selectedBlogSlug, blogPosts, setSelectedBlogSlug, setCurrentView, showToast, setSelectedCalculator } = useApp();

  const post = blogPosts.find((p) => p.slug === selectedBlogSlug) || blogPosts[0];
  const headings = extractHeadings(post.content);

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'success');
    }
  };

  const handleInternalNav = (path: string) => {
    if (path === '/tools') {
      setCurrentView('tools');
    } else if (path === '/countries') {
      setCurrentView('countries');
    } else if (path === '/guides') {
      setCurrentView('guides');
    } else if (path === '/blog') {
      setCurrentView('blog');
    } else if (path.startsWith('/blog/')) {
      setSelectedBlogSlug(path.replace('/blog/', ''));
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const sameCategoryPosts = blogPosts.filter((p) => p.id !== post.id && p.category === post.category);
  const otherPosts = blogPosts.filter((p) => p.id !== post.id && p.category !== post.category);
  const relatedPosts = [...sameCategoryPosts, ...otherPosts].slice(0, 3);

  return (
    <article id="blog-post-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button & Action Toolbar */}
      <div className="flex items-center justify-between">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            setCurrentView('blog');
          }}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Tax Articles</span>
        </a>
        <button
          type="button"
          onClick={handleShare}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Article</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="space-y-4 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-100">
            {post.category}
          </span>
          <span className="text-slate-400">•</span>
          <span className="flex items-center gap-1 text-slate-500 font-medium">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
          <span className="text-slate-400">•</span>
          <time dateTime={post.publishDate} className="text-slate-500">
            Updated {post.publishDate}
          </time>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          {post.excerpt}
        </p>

        {/* Author Byline */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              AT
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{post.author}</div>
              <div className="text-xs text-slate-500">{post.authorRole || 'Indirect Tax & Compliance Editorial Team'}</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Reference Checked</span>
          </div>
        </div>
      </header>

      {/* Visual Workflow Overview */}
      <ArticleVisualDiagram category={post.category} title={post.title} />

      {/* Table of Contents */}
      {headings.length >= 2 && (
        <nav aria-label="Table of Contents" className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
            <ListOrdered className="w-4 h-4" />
            <span>In This Guide</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm">
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`} className="text-slate-700 hover:text-indigo-600 hover:underline font-medium">
                  • {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Article Content Rendered via Markdown Parser */}
      <MarkdownContentRenderer content={post.content} onInternalNav={handleInternalNav} />

      {/* Official Government Sources & References */}
      <section className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-2.5 text-xs text-slate-700">
        <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
          Primary Statutory Reference Portals
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {[
            { label: 'India GST Portal (GSTN)', url: 'https://www.gst.gov.in' },
            { label: 'UK HMRC VAT Guidance', url: 'https://www.gov.uk/government/organisations/hm-revenue-customs' },
            { label: 'Australia ATO GST', url: 'https://www.ato.gov.au' },
            { label: 'Singapore IRAS GST', url: 'https://www.iras.gov.sg' },
            { label: 'US State Tax Directory (IRS)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/state-government-websites' },
          ].map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 underline font-medium"
            >
              <span>{src.label}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </section>

      {/* Tags & Interactive CTA Banner */}
      <div className="pt-6 border-t border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Topics:
          </span>
          {post.tags.map((t) => (
            <span key={t} className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-mono">
              #{t}
            </span>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-50 border border-indigo-100 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">Run Live Tax Calculations with Precision</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Verify GST splits, UK/EU VAT, reverse tax extractions, and invoice totals instantly with our free online calculators.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCalculator('gst');
                setCurrentView('tools');
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer"
            >
              Open Live Calculators
            </a>
          </div>
        </div>
      </div>

      {/* Related Guides */}
      {relatedPosts.length > 0 && (
        <section className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Related Tax &amp; Invoicing Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedPosts.map((rel) => (
              <a
                key={rel.id}
                href={`/blog/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedBlogSlug(rel.slug);
                  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                </div>
                <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      <TaxDisclaimerBanner />
    </article>
  );
};
