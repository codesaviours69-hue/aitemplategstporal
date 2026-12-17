import { AppView } from '../context/AppContext';
import { COUNTRY_TAX_CONFIGS } from './taxEngine';
import { INITIAL_BLOG_POSTS } from '../data/blogPosts';
import { INITIAL_FAQS } from '../data/faqs';
import { BlogPost } from '../types';

export const SITE_URL = 'https://aitemplate.in';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'website' | 'article';
  jsonLd?: Record<string, any>;
}

const NOINDEX_VIEWS: Set<AppView> = new Set([
  'dashboard',
  'invoices',
  'invoice-new',
  'invoice-detail',
  'customers',
  'customer-detail',
  'products',
  'expenses',
  'payments',
  'reports',
  'team',
  'settings',
  'admin',
  'client-portal',
  'support',
  'not-found',
]);

export function getRouteSeoMetadata(
  view: AppView,
  options?: {
    countryCode?: string;
    blogSlug?: string;
    blogPosts?: BlogPost[];
  }
): RouteSeoMetadata {
  const posts = options?.blogPosts || INITIAL_BLOG_POSTS;

  if (view === 'blog-post') {
    const post = posts.find((p) => p.slug === options?.blogSlug) || posts[0];
    const canonical = `${SITE_URL}/blog/${post.slug}`;
    return {
      title: `${post.title} | AITemplate.in`,
      description: post.excerpt,
      canonical,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishDate,
        dateModified: post.publishDate,
        mainEntityOfPage: canonical,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'AITemplate.in',
          url: SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo.png`,
          },
        },
      },
    };
  }

  if (view === 'country-detail') {
    const code = (options?.countryCode || 'IN').toUpperCase();
    const country = COUNTRY_TAX_CONFIGS[code] || COUNTRY_TAX_CONFIGS['IN'];
    const canonical = `${SITE_URL}/country/${country.code.toLowerCase()}`;
    return {
      title: `${country.name} ${country.taxSystem} Rates (${country.standardRate}%), Thresholds & Invoice Guide | AITemplate.in`,
      description: `Complete ${country.name} ${country.taxName} guide: ${country.standardRate}% standard rate, ${country.registrationThreshold} threshold, exemptions, mandatory invoice checklist, and free ${country.currency} tax calculator.`,
      canonical,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${country.name} ${country.taxSystem} Guide & Calculator`,
        description: country.description,
        url: canonical,
        dateModified: country.lastUpdated,
      },
    };
  }

  if (view === 'faq') {
    return {
      title: 'GST, VAT & Sales Tax FAQs — Common Indirect Tax Questions | AITemplate.in',
      description: 'Answers to 18 frequently asked questions on Indian GST (CGST/SGST/IGST, GSTR-1/3B, LUT), UK & EU VAT (HMRC MTD, OSS), US Sales Tax nexus, HSN/SAC codes, and reverse tax math.',
      canonical: `${SITE_URL}/faq`,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: INITIAL_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    };
  }

  const staticMeta: Partial<Record<AppView, { title: string; description: string; path: string; jsonLd?: Record<string, any> }>> = {
    home: {
      title: 'AITemplate.in — Free GST, VAT & Sales Tax Calculators, Guides & Invoicing',
      description: 'Free GST, VAT, and US Sales Tax calculators, 14 country tax compliance guides, 20 in-depth indirect tax articles, and browser-private B2B tax invoice tools.',
      path: '/',
    },
    tools: {
      title: '18 Free Tax & Financial Calculators (GST, VAT, Reverse Tax, E-Way Bill) | AITemplate.in',
      description: 'Calculate Indian GST (CGST/SGST/IGST), UK/EU VAT, US Sales Tax, reverse tax extractions, E-Way Bill validity, export LUT, margins, late interest, and loan EMI online for free.',
      path: '/tools',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'AITemplate.in Global Tax & Financial Calculator Suite',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        url: `${SITE_URL}/tools`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    },
    countries: {
      title: '14 Country Indirect Tax Guides (GST, VAT & US Sales Tax Directory) | AITemplate.in',
      description: 'Compare statutory GST, VAT, and Sales Tax rates, registration thresholds, exemptions, and B2B invoice requirements across India, UK, USA, UAE, Canada, Australia, Singapore, and Europe.',
      path: '/countries',
    },
    blog: {
      title: 'Indirect Tax Blog & Compliance Guides (GST, VAT, Sales Tax, Invoicing) | AITemplate.in',
      description: 'Browse 20 detailed, worked-example guides on Indian GST, GSTR-1/3B/9 reconciliation, Section 17(5) blocked credits, UK/EU VAT OSS, US Sales Tax Wayfair nexus, and B2B invoicing.',
      path: '/blog',
    },
    guides: {
      title: 'Indirect Tax Architecture Frameworks (Dual GST, VAT, Nexus, RCM & ITC) | AITemplate.in',
      description: 'Structured technical manuals explaining Dual GST, B2B VAT invoicing, US Economic Nexus, Reverse Charge Mechanism (RCM), and Input Tax Credit reconciliation.',
      path: '/guides',
    },
    about: {
      title: 'About AITemplate.in — Mission, Methodology & Editorial Standards',
      description: 'Learn how AITemplate.in builds free, decimal-safe GST, VAT, and Sales Tax calculators and verifies statutory tax guides against primary government revenue authorities.',
      path: '/about',
    },
    contact: {
      title: 'Contact Us — AITemplate.in Support & Editorial Team',
      description: 'Contact AITemplate.in for tax guide corrections, calculator feedback, privacy inquiries, or general platform support.',
      path: '/contact',
    },
    'legal-privacy': {
      title: 'Privacy Policy & Google AdSense Disclosures | AITemplate.in',
      description: 'Read AITemplate.in’s Privacy Policy covering local browser storage, Google AdSense advertising cookies, opt-out links, GDPR, and CCPA privacy rights.',
      path: '/privacy-policy',
    },
    'legal-terms': {
      title: 'Terms of Service | AITemplate.in',
      description: 'Terms of Service governing use of AITemplate.in’s free indirect tax calculators, educational guides, and invoicing tools.',
      path: '/terms-of-service',
    },
    'legal-disclaimer': {
      title: 'Statutory Tax & Legal Disclaimer | AITemplate.in',
      description: 'Important informational disclaimer clarifying that AITemplate.in calculators and guides are for estimation and educational reference only.',
      path: '/tax-disclaimer',
    },
    'legal-cookies': {
      title: 'Cookie & Browser Storage Policy | AITemplate.in',
      description: 'Details on necessary storage, performance diagnostics, functional preferences, and Google AdSense advertising cookies used on AITemplate.in.',
      path: '/cookie-policy',
    },
    'legal-editorial': {
      title: 'Editorial Integrity & Fact-Checking Policy | AITemplate.in',
      description: 'How AITemplate.in verifies indirect tax rates, statutory thresholds, and compliance guides against official government revenue authorities.',
      path: '/editorial-policy',
    },
  };

  const entry = staticMeta[view];
  if (entry) {
    return {
      title: entry.title,
      description: entry.description,
      canonical: entry.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${entry.path}`,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      ogType: 'website',
      jsonLd: entry.jsonLd,
    };
  }

  if (view === 'not-found') {
    return {
      title: 'Page Not Found (404) | AITemplate.in',
      description: 'The requested page could not be found on AITemplate.in.',
      canonical: `${SITE_URL}/`,
      robots: 'noindex, nofollow',
      ogType: 'website',
    };
  }

  return {
    title: 'Invoicing Workspace | AITemplate.in',
    description: 'Local browser workspace for drafting GST, VAT, and Sales Tax invoices on AITemplate.in.',
    canonical: `${SITE_URL}/`,
    robots: NOINDEX_VIEWS.has(view) ? 'noindex, nofollow' : 'index, follow',
    ogType: 'website',
  };
}
