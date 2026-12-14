import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';

import { LegalDocument } from '@/components/legal/LegalDocument';
import { PageSchema } from '@/components/PageSchema';
import { metadataFor } from '@/lib/pages';

export const metadata: Metadata = metadataFor('/legal/b2c-seo-website-builder-privacy');

export default function PluginPrivacyPolicyPage() {
  return (
    <>
      <PageSchema path="/legal/b2c-seo-website-builder-privacy" />

      <Breadcrumbs path="/legal/b2c-seo-website-builder-privacy" />
      <LegalDocument filename="b2c-seo-website-builder-privacy.md" />
    </>
  );
}
