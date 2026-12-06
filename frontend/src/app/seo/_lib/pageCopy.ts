import { type CaseStudyKey } from '@/components/marketing/CaseStudyTeaser';
import { type PublicSiteSettings } from '@/lib/api';
import type { FaqItem } from '@/types/FaqItem';

import { seoAuditPrices, type SeoAuditPrices } from './plans';

/** Every word on the /seo page: `SeoLandingPage` is its components in order, and this is what they say. */
export interface SeoPageCopy {
  hero: { titleLines: readonly string[]; accentTitle: string; lead: string };
  /** "SEO audit packages": the section's heading. Its line under it is the same on every audit page. */
  packages: { keyword: string; title: string };
  introduction: { title: string; accentTitle: string; body: string };
  analyse: { title: string; accentTitle: string; description: string };
  recommend: { title: string; accentTitle: string; description: string };
  experiment: { title: string; accentTitle: string; description: string };
  /** The case study the page stands on. */
  caseStudy: { study: CaseStudyKey; title: string; body: string };
  faqTitle: string;
  /** Built per request so the cost answer quotes the prices the admin has set. */
  faqs: (prices: SeoAuditPrices) => FaqItem[];
  /** The call-back form's heading at the foot of the page, the page's own. */
  callTitle: string;
}

export function faqsFor(copy: SeoPageCopy, settings: PublicSiteSettings): FaqItem[] {
  return copy.faqs(seoAuditPrices(settings));
}
