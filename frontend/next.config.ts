import { securityHeaders } from '@freetheplatform/web-security';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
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
      // A prospect report's first links went out as /r/<business>-<token> (2026-11-04); the address is
      // /reports/ since 2026-11-07, and every link already sent or texted is sent on to it, query and all.
      { source: '/r/:key', destination: '/reports/:key', permanent: true },
      // The page's PDF link, until prospect reports stopped having a PDF (owner, 2026-11-12): sent on to the page.
      { source: '/r/:key/pdf', destination: '/reports/:key', permanent: true },
      { source: '/reports/:key/pdf', destination: '/reports/:key', permanent: true },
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
              'https://va.vercel-scripts.com',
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
              'https://va.vercel-scripts.com',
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
      // A prospect report's link, /reports/<business>-<token>: the page, served by Django, noindexed and linked
      // from nowhere (_docs/seo-prospect-outreach.md, "The report's link").
      // The link's preview picture (the page's og:image), which chat and text apps fetch apart from the page.
      { source: '/reports/:key/cover.jpg', destination: `${apiUrl}/api/seo/r/:key/cover.jpg/` },
      // A click from the report on to the SEO page: logged against the prospect, then sent on with campaign tags.
      { source: '/reports/:key/seo', destination: `${apiUrl}/api/seo/r/:key/seo/` },
      { source: '/reports/:key', destination: `${apiUrl}/api/seo/r/:key/` },
    ];
  },
};

export default nextConfig;
