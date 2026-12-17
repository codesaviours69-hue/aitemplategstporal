import { AppView } from '../context/AppContext';
import { COUNTRY_TAX_CONFIGS } from './taxEngine';
import { INITIAL_BLOG_POSTS } from '../data/blogPosts';

export interface RouteParams {
  countryCode?: string;
  blogSlug?: string;
  invoiceId?: string;
  customerId?: string;
}

export interface RouteMatch {
  view: AppView;
  params?: RouteParams;
}

export function getViewFromPath(pathname: string): RouteMatch {
  const cleanPath = pathname.toLowerCase().trim().replace(/\/+$/, '') || '/';

  // Static Public Routes
  if (cleanPath === '/' || cleanPath === '/home') return { view: 'home' };
  if (cleanPath === '/tools' || cleanPath === '/calculators') return { view: 'tools' };
  if (cleanPath === '/countries') return { view: 'countries' };
  if (cleanPath === '/blog') return { view: 'blog' };
  if (cleanPath === '/guides') return { view: 'guides' };
  if (cleanPath === '/faq') return { view: 'faq' };
  if (cleanPath === '/support') return { view: 'support' };
  if (cleanPath === '/about' || cleanPath === '/about-us') return { view: 'about' };
  if (cleanPath === '/contact' || cleanPath === '/contact-us') return { view: 'contact' };

  // Static Legal Routes
  if (cleanPath === '/privacy-policy' || cleanPath === '/legal-privacy' || cleanPath === '/privacy') {
    return { view: 'legal-privacy' };
  }
  if (cleanPath === '/terms-of-service' || cleanPath === '/legal-terms' || cleanPath === '/terms') {
    return { view: 'legal-terms' };
  }
  if (cleanPath === '/tax-disclaimer' || cleanPath === '/legal-disclaimer' || cleanPath === '/disclaimer') {
    return { view: 'legal-disclaimer' };
  }
  if (cleanPath === '/cookie-policy' || cleanPath === '/legal-cookies' || cleanPath === '/cookies') {
    return { view: 'legal-cookies' };
  }
  if (cleanPath === '/editorial-policy' || cleanPath === '/legal-editorial' || cleanPath === '/editorial') {
    return { view: 'legal-editorial' };
  }

  // Dashboard & Workspace Routes
  if (cleanPath === '/dashboard') return { view: 'dashboard' };
  if (cleanPath === '/invoices') return { view: 'invoices' };
  if (cleanPath === '/invoices/new') return { view: 'invoice-new' };
  if (cleanPath === '/customers') return { view: 'customers' };
  if (cleanPath === '/products') return { view: 'products' };
  if (cleanPath === '/expenses') return { view: 'expenses' };
  if (cleanPath === '/payments') return { view: 'payments' };
  if (cleanPath === '/reports') return { view: 'reports' };
  if (cleanPath === '/team') return { view: 'team' };
  if (cleanPath === '/settings') return { view: 'settings' };
  if (cleanPath === '/admin') return { view: 'admin' };
  if (cleanPath === '/portal' || cleanPath === '/client-portal') return { view: 'client-portal' };

  // Dynamic Country Route: /country/:code
  const countryMatch = cleanPath.match(/^\/country\/([a-z0-9_-]+)$/);
  if (countryMatch) {
    const code = countryMatch[1].toUpperCase();
    if (COUNTRY_TAX_CONFIGS[code]) {
      return {
        view: 'country-detail',
        params: { countryCode: code },
      };
    }
    return { view: 'not-found' };
  }

  // Dynamic Blog Post Route: /blog/:slug
  const blogMatch = cleanPath.match(/^\/blog\/([a-z0-9_-]+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    if (INITIAL_BLOG_POSTS.some((p) => p.slug === slug)) {
      return {
        view: 'blog-post',
        params: { blogSlug: slug },
      };
    }
    return { view: 'not-found' };
  }

  // Dynamic Invoice Detail Route: /invoices/:id
  const invoiceMatch = cleanPath.match(/^\/invoices\/([a-z0-9_-]+)$/);
  if (invoiceMatch && invoiceMatch[1] !== 'new') {
    return {
      view: 'invoice-detail',
      params: { invoiceId: invoiceMatch[1] },
    };
  }

  // Unknown paths render dedicated 404 view (with noindex) instead of Soft 404 homepage
  return { view: 'not-found' };
}

export function getPathFromView(view: AppView, params?: RouteParams): string {
  switch (view) {
    case 'home':
      return '/';
    case 'tools':
      return '/tools';
    case 'countries':
      return '/countries';
    case 'country-detail':
      return params?.countryCode ? `/country/${params.countryCode.toLowerCase()}` : '/countries';
    case 'blog':
      return '/blog';
    case 'blog-post':
      return params?.blogSlug ? `/blog/${params.blogSlug}` : '/blog';
    case 'guides':
      return '/guides';
    case 'faq':
      return '/faq';
    case 'support':
      return '/support';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'legal-privacy':
      return '/privacy-policy';
    case 'legal-terms':
      return '/terms-of-service';
    case 'legal-disclaimer':
      return '/tax-disclaimer';
    case 'legal-cookies':
      return '/cookie-policy';
    case 'legal-editorial':
      return '/editorial-policy';

    case 'dashboard':
      return '/dashboard';
    case 'invoices':
      return '/invoices';
    case 'invoice-new':
      return '/invoices/new';
    case 'invoice-detail':
      return params?.invoiceId ? `/invoices/${params.invoiceId}` : '/invoices';
    case 'customers':
      return '/customers';
    case 'products':
      return '/products';
    case 'expenses':
      return '/expenses';
    case 'payments':
      return '/payments';
    case 'reports':
      return '/reports';
    case 'team':
      return '/team';
    case 'settings':
      return '/settings';
    case 'admin':
      return '/admin';
    case 'client-portal':
      return '/portal';

    default:
      return '/';
  }
}
