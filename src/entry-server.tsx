import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getViewFromPath } from './utils/router';
import { getRouteSeoMetadata, RouteSeoMetadata } from './utils/seo';
import { COUNTRY_TAX_CONFIGS } from './utils/taxEngine';
import { INITIAL_BLOG_POSTS } from './data/blogPosts';

export function getPrerenderRoutes(): string[] {
  const staticRoutes = [
    '/',
    '/tools',
    '/countries',
    '/blog',
    '/guides',
    '/faq',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/tax-disclaimer',
    '/cookie-policy',
    '/editorial-policy',
  ];

  const countryRoutes = Object.keys(COUNTRY_TAX_CONFIGS).map(
    (code) => `/country/${code.toLowerCase()}`
  );

  const blogRoutes = INITIAL_BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...countryRoutes, ...blogRoutes];
}

export function renderRoute(pathname: string): { html: string; seo: RouteSeoMetadata } {
  const match = getViewFromPath(pathname);
  const seo = getRouteSeoMetadata(match.view, {
    countryCode: match.params?.countryCode,
    blogSlug: match.params?.blogSlug,
    blogPosts: INITIAL_BLOG_POSTS,
  });

  const html = renderToString(<App initialPath={pathname} />);
  return { html, seo };
}
