import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ArrowRight, Clock, Share2, Tag, CheckCircle2 } from 'lucide-react';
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
      // Markdown link [label](href)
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
            <h2 key={blockIdx} className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-10 mb-4 border-b border-slate-200 pb-2">
              {parseInlineMarkdown(block.replace(/^##\s+/, ''), onInternalNav)}
            </h2>
          );
        }

        if (block.startsWith('### ')) {
          return (
            <h2 key={blockIdx} className="text-lg sm:text-xl font-bold text-slate-900 mt-8 mb-3 flex items-center gap-2">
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

      {/* Article Content Rendered via Markdown Parser */}
      <MarkdownContentRenderer content={post.content} onInternalNav={handleInternalNav} />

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

        {/* Interactive In-Article CTA */}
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

      {/* Related Guides for Internal Linking & Reader Discovery */}
      {relatedPosts.length > 0 && (
        <section className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Related Tax & Invoicing Guides</h2>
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

      {/* Statutory YMYL Disclaimer */}
      <TaxDisclaimerBanner />
    </article>
  );
};
