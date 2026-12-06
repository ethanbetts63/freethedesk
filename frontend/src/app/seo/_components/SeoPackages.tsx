'use client';

import { useMemo } from 'react';

import { PackagesSection, usePackageChoice } from '@/components/marketing/Packages';
import { type PublicSiteSettings } from '@/lib/api';

import type { SeoPageCopy } from '../_lib/pageCopy';
import { buildSeoPlans } from '../_lib/plans';
import { SeoSignupDialog } from './SeoSignupDialog';

/** The audits a customer can buy, each card opening the order form over the page. */
export function SeoPackages({
  settings,
  copy,
}: {
  settings: PublicSiteSettings;
  copy: SeoPageCopy['packages'];
}) {
  const plans = useMemo(() => buildSeoPlans(settings), [settings]);
  const { selectedCode, choose, open, dialogRef } = usePackageChoice(plans, 'seo');

  return (
    <PackagesSection
      id="signup"
      endId="signup-end"
      keyword={copy.keyword}
      title={copy.title}
      lead="One written report, paid once. The three differ in what they read."
      plans={plans}
      kicker="Recommendations based on"
      cardTitle={(plan) => `${plan.name} SEO audit`}
      onChoose={open}
    >
      <SeoSignupDialog
        dialogRef={dialogRef}
        plans={plans}
        selectedCode={selectedCode}
        onChoose={choose}
        settings={settings}
      />
    </PackagesSection>
  );
}
