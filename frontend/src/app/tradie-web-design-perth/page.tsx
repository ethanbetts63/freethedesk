import type { Metadata } from 'next';

import { WebsiteLandingPage } from '@/app/website-development/_components/WebsiteLandingPage';
import { metadataFor } from '@/lib/pages';

import { TRADIE_COPY } from './_lib/copy';

export const metadata: Metadata = metadataFor('/tradie-web-design-perth');

/* The hourly rate is the admin's, so this page renders per request. */
export const dynamic = 'force-dynamic';

/**
 * The website page's tradie variation (owner, 2026-12-06): the same layout and packages, with its
 * own words. Why trades, and which searches, is at the top of its copy.
 */
export default function TradieWebDesignPage() {
  return <WebsiteLandingPage path="/tradie-web-design-perth" copy={TRADIE_COPY} />;
}
