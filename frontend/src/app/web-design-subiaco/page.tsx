import type { Metadata } from 'next';

import { WebsiteLandingPage } from '@/app/website-development/_components/WebsiteLandingPage';
import { metadataFor } from '@/lib/pages';

import { SUBIACO_COPY } from './_lib/copy';

export const metadata: Metadata = metadataFor('/web-design-subiaco');

/* The hourly rate is the admin's, so this page renders per request. */
export const dynamic = 'force-dynamic';

/** The website page's layout, written for Subiaco (owner, 2026-12-30). */
export default function WebDesignSubiacoPage() {
  return <WebsiteLandingPage path="/web-design-subiaco" copy={SUBIACO_COPY} />;
}
