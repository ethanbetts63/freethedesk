import type { Metadata } from 'next';

import { WebsiteLandingPage } from '@/app/website-development/_components/WebsiteLandingPage';
import { metadataFor } from '@/lib/pages';

import { INGLEWOOD_COPY } from './_lib/copy';

export const metadata: Metadata = metadataFor('/web-design-inglewood');

/* The hourly rate is the admin's, so this page renders per request. */
export const dynamic = 'force-dynamic';

/** The website page's layout, written for Inglewood (owner, 2026-12-06). */
export default function WebDesignInglewoodPage() {
  return <WebsiteLandingPage path="/web-design-inglewood" copy={INGLEWOOD_COPY} />;
}
