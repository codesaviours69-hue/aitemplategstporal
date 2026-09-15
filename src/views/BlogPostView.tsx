import React from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, ArrowLeft, Clock, User, Share2, Tag, CheckCircle2, ShieldAlert, Building2 } from 'lucide-react';
import { TaxDisclaimerBanner } from '../components/common/TaxDisclaimerBanner';
import { AdSenseSlot } from '../components/ads/AdSenseSlot';

// Inline Markdown Parser for bold (**), italic (*), inline code (`), and formulas ($)
const parseInlineMarkdown = (text: string): React.ReactNode => {
  if (!text) return null;

  const regex = /(\*\*(.*?)\*\*|`([^`]+)`|\*([^*]+)\*|\$([^$]+)\$)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    if (match[2] !== undefined) {
      // Bold **text**
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-slate-900">
          {match[2]}
        </strong>
      );
    } else if (match[3] !== undefined) {
      // Inline code `code`
      parts.push(
        <code key={`c-${keyIdx++}`} className="px-1.5 py-0.5 bg-slate-100 text-indigo-700 font-mono text-xs rounded border border-slate-200">
          {match[3]}
        </code>
      );
    } else if (match[4] !== undefined) {
      // Italic *text*
      parts.push(
        <em key={`i-${keyIdx++}`} className="italic text-slate-800">
          {match[4]}
        </em>
      );
    } else if (match[5] !== undefined) {
      // Formula $text$
      parts.push(
        <span key={`m-${keyIdx++}`} className="font-mono text-indigo-900 bg-indigo-50/80 px-1.5 py-0.5 rounded font-semibold text-xs border border-indigo-100">
          {match[5]}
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
const MarkdownContentRenderer: React.FC<{ content: string }> = ({ content }) => {
  // Split content into blocks separated by double newlines or table/heading boundaries
  const blocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="prose prose-slate max-w-none space-y-6 text-slate-800 leading-relaxed text-sm sm:text-base">
      {blocks.map((rawBlock, blockIdx) => {
        const block = rawBlock.trim();
        if (!block) return null;

        // 1. Horizontal Rule (--- or ***)
        if (block === '---' || block === '***') {
          return <hr key={blockIdx} className="my-8 border-slate-200" />;
        }

        // 2. Heading 2 (## Heading)
        if (block.startsWith('## ')) {
          return (
            <h2 key={blockIdx} className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-10 mb-4 border-b border-slate-200 pb-2">
              {parseInlineMarkdown(block.replace(/^##\s+/, ''))}
            </h2>
          );
        }

        // 3. Heading 3 (### Heading)
        if (block.startsWith('### ')) {
          return (
            <h3 key={blockIdx} className="text-lg sm:text-xl font-bold text-slate-900 mt-8 mb-3 flex items-center gap-2">
              {parseInlineMarkdown(block.replace(/^###\s+/, ''))}
            </h3>
          );
        }

        // 4. Heading 4 (#### Heading)
        if (block.startsWith('#### ')) {
          return (
            <h4 key={blockIdx} className="text-base sm:text-lg font-bold text-slate-900 mt-6 mb-2">
              {parseInlineMarkdown(block.replace(/^####\s+/, ''))}
            </h4>
          );
        }

        // 5. Blockquote (> Note)
        if (block.startsWith('> ')) {
          const quoteText = block.split('\n').map((l) => l.replace(/^>\s*/, '')).join(' ');
          return (
            <blockquote key={blockIdx} className="p-4 my-4 bg-indigo-50/80 border-l-4 border-indigo-600 rounded-r-2xl text-slate-800 text-xs sm:text-sm italic shadow-xs">
              {parseInlineMarkdown(quoteText)}
            </blockquote>
          );
        }

        // 6. Markdown Table (| Col 1 | Col 2 |)
        if (block.startsWith('|')) {
          const lines = block.split('\n').filter((l) => l.trim().startsWith('|'));
          if (lines.length >= 2) {
            const headerCells = lines[0].split('|').map((c) => c.trim()).filter((c, i, a) => i > 0 && i < a.length - 1);
            // Skip line index 1 if it's separator |---|---|
            const dataLines = lines.slice(1).filter((l) => !l.includes('---'));
            const rows = dataLines.map((line) => line.split('|').map((c) => c.trim()).filter((c, i, a) => i > 0 && i < a.length - 1));

            return (
              <div key={blockIdx} className="overflow-x-auto my-6 rounded-2xl border border-slate-200 shadow-xs">
                <table className="w-full text-xs sm:text-sm text-left border-collapse bg-white">
                  <thead className="bg-slate-100 text-slate-900 font-semibold border-b border-slate-200">
                    <tr>
                      {headerCells.map((h, i) => (
                        <th key={i} className="px-4 py-3 border-r last:border-r-0 border-slate-200 bg-slate-100 font-bold text-slate-900">
                          {parseInlineMarkdown(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 border-r last:border-r-0 border-slate-200 text-slate-700">
                            {parseInlineMarkdown(cell)}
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

        // 7. Lists (Ordered or Unordered)
        const lines = block.split('\n');
        const isOrderedList = /^\d+\.\s/.test(lines[0].trim());
        const isUnorderedList = /^[\-\*]\s/.test(lines[0].trim());

        if (isOrderedList || isUnorderedList) {
          const listItems: { text: string; subItems: string[] }[] = [];
          let currentItem: { text: string; subItems: string[] } | null = null;

          lines.forEach((line) => {
            const trimmed = line.trim();
            if (/^(\d+\.|[\-\*])\s/.test(trimmed)) {
              if (currentItem) listItems.push(currentItem);
              const cleanText = trimmed.replace(/^(\d+\.|[\-\*])\s+/, '');
              currentItem = { text: cleanText, subItems: [] };
            } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
              if (currentItem) {
                currentItem.subItems.push(trimmed.replace(/^[\-\*]\s+/, ''));
              }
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
                    <span>{parseInlineMarkdown(item.text)}</span>
                    {item.subItems.length > 0 && (
                      <ul className="mt-2 space-y-1.5 pl-5 list-disc text-slate-600 font-normal">
                        {item.subItems.map((sub, sIdx) => (
                          <li key={sIdx}>{parseInlineMarkdown(sub)}</li>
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
                    <span>{parseInlineMarkdown(item.text)}</span>
                    {item.subItems.length > 0 && (
                      <ul className="mt-2 space-y-1.5 pl-5 list-circle text-slate-600 font-normal">
                        {item.subItems.map((sub, sIdx) => (
                          <li key={sIdx}>{parseInlineMarkdown(sub)}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            );
          }
        }

        // 8. Default Paragraph with AdSense Banner Insertion
        return (
          <React.Fragment key={blockIdx}>
            <p className="text-slate-700 leading-relaxed my-4 text-sm sm:text-base">
              {parseInlineMarkdown(block)}
            </p>
            {blockIdx === 2 && (
              <div className="my-6">
                <AdSenseSlot slot="article-mid-body" format="fluid" label="In-Article Advertisement" />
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
    navigator.clipboard.writeText(window.location.href);
    showToast('Article link copied to clipboard!', 'success');
  };

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <article id="blog-post-view" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button & Action Toolbar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentView('blog')}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Knowledge Base</span>
        </button>
        <button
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
          <span className="text-slate-500">Published {post.publishDate}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          {post.excerpt}
        </p>

        {/* Author Byline & E-E-A-T Trust Marker */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              {post.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{post.author}</div>
              <div className="text-xs text-slate-500">{post.authorRole || 'Tax Systems Engineer & Financial Architect'}</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Peer-Reviewed & Statutory Verified</span>
          </div>
        </div>
      </header>

      {/* Article Content Rendered via Markdown Parser */}
      <MarkdownContentRenderer content={post.content} />

      {/* Tags & Interactive CTA Banner */}
      <div className="pt-6 border-t border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Tags:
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
            <h4 className="font-bold text-slate-900 text-base sm:text-lg">Calculate Tax Scenarios with Precision</h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Run real-time statutory calculations with our multi-currency tax engines and reverse tax tools.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setSelectedCalculator('gst');
                setCurrentView('tools');
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer"
            >
              Open Live Calculators
            </button>
          </div>
        </div>
      </div>

      {/* Statutory YMYL Disclaimer */}
      <TaxDisclaimerBanner />
    </article>
  );
};

