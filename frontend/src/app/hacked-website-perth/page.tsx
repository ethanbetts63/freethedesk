import type { Metadata } from 'next';

import { WebsiteLandingPage } from '@/app/website-development/_components/WebsiteLandingPage';
import { metadataFor } from '@/lib/pages';

import { HACKED_COPY } from './_lib/copy';

export const metadata: Metadata = metadataFor('/hacked-website-perth');

/* The hourly rate is the admin's, so this page renders per request. */
export const dynamic = 'force-dynamic';

/**
 * The website page for a business whose site has been hacked (owner, 2026-12-23): a whole new site in
 * the same three packages at the same prices. It is not a clean-up service, and says so.
 */
export default function HackedWebsitePage() {
  return <WebsiteLandingPage path="/hacked-website-perth" copy={HACKED_COPY} />;
}
