import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { ClarityAnalytics } from '@/components/analytics/ClarityAnalytics';
import { CloudflareWebAnalytics } from '@/components/analytics/CloudflareWebAnalytics';
import { ContactClickTracking } from '@/components/analytics/ContactClickTracking';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import StructuredDataScript from '@/components/seo/StructuredDataScript';
import { SiteChrome } from '@/components/SiteChrome';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { isProductionSite, onCloudflare } from '@/lib/deploy';
import { STATIC_PAGES } from '@/lib/pages';
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/seo';
import { SITE_URL } from '@/lib/siteConfig';
import './globals.css';

/**
 * Clarity records only the production site. The id is public, so an env var
 * alone could not keep a local or preview build out: with it set on a
 * developer's machine, Clarity filed localhost sessions beside real ones for a
 * month (the r3 search report, 2026-10-13). `isProductionSite` is true on both
 * hosts' production deployments (lib/deploy).
 */
function clarityProjectId(): string {
  return isProductionSite() ? (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? '') : '';
}

/**
 * GA4's measurement id. Public in the same way Clarity's is -- it ships in the
 * gtag.js URL -- and unset outside production for the same reason, so a preview
 * deploy does not file its traffic under the real property.
 */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '';

/**
 * The three signed-in portals and the credential and token routes, kept out of
 * the property.
 *
 * Neither CLARITY_EXCLUDED_ROUTES nor APPLICATION_ROUTES, though it overlaps
 * both. Clarity's list is a security decision about what a third party gets a
 * picture of, and APPLICATION_ROUTES is about which chrome a page wears;
 * neither is a measurement decision. The portals are excluded for a
 * measurement reason: staff live in these three for hours a day, and left in
 * they sit on top of every engagement, retention and landing-page number on the
 * property. The rest are excluded because GA never receives a secret
 * (integrations-standard.md section 8): /sale/{reference}/{token} is an emailed
 * bearer link, and a prefix cannot spare /sale/{reference} without it.
 */
const GA_EXCLUDED_ROUTES = [
  '/dashboard',
  '/portal',
  '/seo-portal',
  '/login',
  '/account',
  '/reset-password',
  '/sale',
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Every page's title ends on the business name after a dash; the homepage's says it itself.
  title: { default: STATIC_PAGES['/'].title, template: '%s - freethedesk' },
  description: STATIC_PAGES['/'].description,
  verification: {
    google: 'NPT1jo_98rxtDYj63w_sk4NePShMgItyKEdFQdigwOk',
  },
  icons: {
    icon: [
      { url: '/logo-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/logo-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/logo-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/logo-180x180.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const clarityId = clarityProjectId();
  // Vercel's two scripts are served by Vercel alone and 404 on the Worker, which has Cloudflare's own instead.
  const cloudflare = onCloudflare();
  const cloudflareAnalyticsToken =
    cloudflare && isProductionSite() ? (process.env.CF_WEB_ANALYTICS_TOKEN ?? '') : '';

  return (
    <html lang="en">
      <body>
        <StructuredDataScript structuredData={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <ScrollToTop />
        {/* Chrome is passed in already rendered, so its markup stays on the
            server and SiteChrome only decides which routes show it. AuthProvider
            is deliberately NOT here: it belongs to the signed-in areas, and in
            the root layout it hydrated on every marketing page and fired a
            profile request per view. The header's Login / Log out comes from
            cookie presence on the server instead (lib/session), which is also
            why every route renders per request. */}
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
        {!cloudflare && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
        {cloudflareAnalyticsToken && <CloudflareWebAnalytics token={cloudflareAnalyticsToken} />}
        {clarityId && <ClarityAnalytics projectId={clarityId} />}
        {GA_MEASUREMENT_ID && (
          <>
            <GoogleAnalytics
              measurementId={GA_MEASUREMENT_ID}
              excludedRoutes={GA_EXCLUDED_ROUTES}
            />
            <ContactClickTracking excludedRoutes={GA_EXCLUDED_ROUTES} />
          </>
        )}
      </body>
    </html>
  );
}
