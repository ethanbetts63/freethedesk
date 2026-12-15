import { readdirSync } from 'node:fs';
import path from 'node:path';

import { securityHeaders } from '@freetheplatform/web-security';
import type { NextConfig } from 'next';

/**
 * Which host this build is for. `npm run deploy` builds with the Worker's own variables from wrangler.jsonc, so
 * DEPLOY_HOST is `cloudflare` there and unset on Vercel. Read here only for what is fixed at build time (the CSP
 * below); the running site reads it through lib/deploy.
 */
const ON_CLOUDFLARE = process.env.DEPLOY_HOST === 'cloudflare';

/**
 * The guides with a picture, `public/images/guides/<slug>.webp` (GUIDE_IMAGES_DIR in lib/guideSite), listed while
 * building: the Worker has no `public/` to look in at request time. lib/guideView reads the list.
 */
const GUIDE_IMAGE_SLUGS = readdirSync(path.join(process.cwd(), 'public', 'images', 'guides'))
  .filter((file) => file.endsWith('.webp'))
  .map((file) => file.slice(0, -'.webp'.length))
  .join(',');

/**
 * Vercel's Web Analytics and Speed Insights on Vercel. On the Worker, Cloudflare Web Analytics: the zone's automatic
 * setup injects its beacon into each page, which loads from static.cloudflareinsights.com and reports to
 * cloudflareinsights.com.
 */
const HOST_ANALYTICS = ON_CLOUDFLARE
  ? {
      script: ['https://static.cloudflareinsights.com'],
      connect: ['https://cloudflareinsights.com'],
    }
  : { script: ['https://va.vercel-scripts.com'], connect: ['https://va.vercel-scripts.com'] };

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  env: { GUIDE_IMAGE_SLUGS },
  turbopack: {
    rules: {
      // Markdown imported with `?raw` is its text: the guides and the legal documents are bundled at build time
      // through `import.meta.glob` (lib/articleSlugs, components/legal/LegalDocument), not read from disk.
      '*.md': { condition: { query: '?raw' }, type: 'raw' },
    },
  },
  experimental: {
    serverActions: {
      // The composer and the invoice email post their attachments through a
      // server action. Django allows 24 MB of attachments in total; the
      // default 1 MB here refused anything larger before Django saw it, as a
      // bare 500. A little over Django's total, so its limits are the ones
      // that answer, with room for the multipart framing.
      bodySizeLimit: '25mb',
    },
  },
  // Addresses Google has already seen. They went out on 9 September 2026 with
  // the config rewrite and the Perth page, still listed in Google, answered 404
  // until they came back. Remove one only once Search Console no longer has it.
  async redirects() {
    return [
      // Moved under /dashboard; a signed-in page, so temporary.
      { source: '/change-password', destination: '/dashboard/change-password', permanent: false },
      { source: '/websites', destination: '/', permanent: true },
      { source: '/dealer-websites', destination: '/', permanent: true },
      { source: '/website-builder', destination: '/dealers', permanent: true },
      // The interactive builder was retired on 2026-10-07; dealers land on the overview.
      // Folded into the packages on /website-development on 2026-10-07.
      {
        source: '/web-application-development',
        destination: '/website-development',
        permanent: true,
      },
      { source: '/website-packages', destination: '/website-development', permanent: true },
      { source: '/dealership-website-builder', destination: '/dealers', permanent: true },
      {
        source: '/website-development-perth',
        destination: '/website-development',
        permanent: true,
      },
      // The redesign page became the WordPress page on 2026-11-22: the same move off WordPress,
      // at an address that says so.
      {
        source: '/website-redesign-perth',
        destination: '/wordpress-web-design-perth',
        permanent: true,
      },
      // The plugin's page took the plugin's name on 2026-12-11 (owner). Before the trailing-slash rule, so
      // /seo-website-redesign, with a slash or anything under it, is one hop.
      {
        source: '/seo-website-redesign/:path*',
        destination: '/b2c-seo-website-builder',
        permanent: true,
      },
      { source: '/dealers/signup', destination: '/licensing#signup', permanent: true },
      { source: '/work/:path*', destination: '/portfolio/:path*', permanent: true },
      // Retired on 2026-10-14; every price is on the homepage mosaic and its service page.
      { source: '/pricing', destination: '/#pricing', permanent: true },
      {
        source: '/legal/seo-subscription-terms',
        destination: '/legal/seo-audit-terms',
        permanent: true,
      },
      // The five industry SEO pages, retired on 2026-12-06 (owner). Each was /seo in its trade's words, and
      // Google showed them for /seo's own searches, so /seo answers those alone.
      { source: '/seo/tradies', destination: '/seo', permanent: true },
      { source: '/seo/builders', destination: '/seo', permanent: true },
      { source: '/seo/health-clinics', destination: '/seo', permanent: true },
      { source: '/seo/professional-services', destination: '/seo', permanent: true },
      { source: '/seo/dealerships', destination: '/seo', permanent: true },
      // One address a page: /seo/ goes to /seo. The trailing-slash redirect is skipped above so /api/.../ reaches
      // Django with its slash, so the pages take theirs off here, /api aside.
      { source: '/:path((?!api/).+)/', destination: '/:path', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders({
          // Next's App Router inlines its own bootstrap, and Tailwind and
          // React's `style` prop both produce inline styles. The alternative
          // is a per-request nonce, which forces every page dynamic.
          allowInlineScripts: true,
          allowInlineStyles: true,

          hosts: {
            script: [
              // Wildcard, not www: the tag only bootstraps, and pulls the
              // recorder from scripts.clarity.ms.
              'https://*.clarity.ms',
              ...HOST_ANALYTICS.script,
              'https://js.stripe.com',
              // GA4. gtag.js is served from googletagmanager.com even when Tag
              // Manager itself is not in use.
              'https://www.googletagmanager.com',
            ],
            img: [
              'https://www.clarity.ms',
              'https://c.clarity.ms',
              // GA4's fallback transport: where `sendBeacon` is unavailable the
              // hit goes out as a pixel, so img-src is what carries it.
              'https://www.googletagmanager.com',
              'https://*.google-analytics.com',
              // Google Ads, through the GA4 link: the audience and conversion
              // pings go out as pixels to google.com, the visitor's country
              // domain and doubleclick.
              'https://www.google.com',
              'https://www.google.com.au',
              'https://googleads.g.doubleclick.net',
            ],
            connect: [
              'https://*.clarity.ms',
              ...HOST_ANALYTICS.connect,
              'https://api.stripe.com',
              // GA4 collection. Three hosts, not one: hits go to
              // *.google-analytics.com and to analytics.google.com and
              // www.google.com (which `*.analytics.google.com` never matched: a
              // wildcard skips the bare host), and the tag fetches its own
              // remote config from googletagmanager.com after loading.
              'https://*.google-analytics.com',
              'https://*.google.com',
              'https://www.googletagmanager.com',
              // Google Ads, the same pings by fetch: *.google.com does not
              // cover the .com.au domain.
              'https://www.google.com.au',
              'https://googleads.g.doubleclick.net',
            ],
            frame: ['https://js.stripe.com', 'https://hooks.stripe.com'],
          },
        }),
      },
    ];
  },
  async rewrites() {
    const apiUrl = process.env.DJANGO_API_URL ?? 'http://127.0.0.1:8000';

    return [
      { source: '/api/:path*/', destination: `${apiUrl}/api/:path*/` },
      { source: '/api/:path*', destination: `${apiUrl}/api/:path*` },
      // A sample's companion report, /reports/<business>-<token> (a plugin preview's or a full build's): the page,
      // served by Django, noindexed and linked from nowhere (_docs/sample-outreach.md). The prospect reports'
      // /r/, /pdf, /seo and cover.jpg addresses were retired with them on 2026-12-13.
      { source: '/reports/:key', destination: `${apiUrl}/api/seo/r/:key/` },
    ];
  },
};

export default nextConfig;
