import type { Metadata } from 'next';

import { FloatingPageCta } from '@/components/FloatingPageCta';
import { CallRequest } from '@/components/marketing/CallRequest';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero } from '@/components/marketing/Hero';
import { Introduction } from '@/components/marketing/Introduction';
import { RelatedPages } from '@/components/marketing/RelatedPages';
import { PageSchema } from '@/components/PageSchema';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { metadataFor } from '@/lib/pages';
import { buildOneOffOffer } from '@/lib/seo';
import { numberSections } from '@/lib/sectionNumbers';
import { getSiteSettingsServer } from '@/lib/serverApi';
import { money } from '@/lib/servicePricing';

import { GbpPackage } from './_components/GbpPackage';
import {
  HowItWorks,
  ScenePicture,
  SectionLink,
  SourcesList,
  VideoSlot,
} from './_components/GbpSections';
import { CALL_FORM, CALL_FORM_ID, GBP_COPY, GBP_VIDEO_SRC, gbpFaqs } from './_lib/copy';
import { GBP_PRODUCT_NAME, gbpPlan } from './_lib/plan';

const PATH = '/google-business-profile-optimisation';

/* The three scene sections alternate sides, the middle one on white. */
const SECTION_LAYOUT = [
  { textSide: 'left', background: 'transparent' },
  { textSide: 'right', background: 'white' },
  { textSide: 'left', background: 'transparent' },
] as const;

export const metadata: Metadata = metadataFor(PATH);

/* The paid job's price is the admin's, so this page renders per request. */
export const dynamic = 'force-dynamic';

/**
 * A free Google Business Profile report (owner, 2026-12-17): the hero and its scene, the
 * introduction, three square-scene sections (what the report holds, its sources, the small fixes),
 * how it works, the sources themselves, the optional paid job, the questions and the call-back
 * form, which takes the website or profile link. The video slot under the hero renders nothing
 * until `GBP_VIDEO_SRC` is set. The words are in `_lib/copy.ts`.
 */
export default async function GoogleBusinessProfileOptimisationPage() {
  const settings = await getSiteSettingsServer(['gbp_optimisation_price']);
  const priceValue = Number(settings.gbp_optimisation_price);
  const price = money(priceValue);
  const plan = gbpPlan(price);
  // The Service node is declared in STATIC_PAGES; only the paid job's one price is added here.
  const serviceOffers = buildOneOffOffer({ price: priceValue, name: GBP_PRODUCT_NAME });
  const copy = GBP_COPY;
  /* Section eyebrows in page order. */
  const numbered: Record<string, string> = numberSections([
    ...copy.sections.map((section) => section.label),
    copy.howItWorks.label,
    copy.sources.label,
    copy.faq.label,
  ]);

  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={PATH} serviceOffers={serviceOffers} />
      <Hero
        path={PATH}
        titleLines={copy.hero.titleLines}
        accentTitle={copy.hero.accentTitle}
        lead={copy.hero.lead}
        primaryHref={CALL_FORM}
        primaryLabel="Get my free report"
        secondaryHref={`#${copy.sources.id}`}
        secondaryLabel="Where the advice comes from"
        trustLine={copy.hero.trustLine}
        endId="hero-end"
        showRating={false}
        visual={<ScenePicture name="hero" eager />}
      />

      <VideoSlot src={GBP_VIDEO_SRC} label="Video: the free Business Profile report" />

      <Introduction
        id="gbp-overview"
        eyebrow={copy.introduction.eyebrow}
        title={copy.introduction.title}
        accentTitle={copy.introduction.accentTitle}
      >
        {copy.introduction.body}
      </Introduction>

      {copy.sections.map((section, index) => (
        <SplitFeatureSection
          key={section.id}
          id={section.id}
          eyebrow={numbered[section.label]}
          title={section.title}
          accentTitle={section.accentTitle}
          description={<p>{section.description}</p>}
          bullets={section.bullets.length ? section.bullets : undefined}
          visual={<ScenePicture name={section.scene} />}
          textSide={SECTION_LAYOUT[index].textSide}
          background={SECTION_LAYOUT[index].background}
          spacing="joined"
          visualShape="square"
          action={<SectionLink {...section.link} />}
        />
      ))}

      <HowItWorks eyebrow={numbered[copy.howItWorks.label]} />
      <SourcesList eyebrow={numbered[copy.sources.label]} />

      <GbpPackage plan={plan} copy={copy.packages} />

      <FloatingPageCta
        label="Get my free report"
        href={CALL_FORM}
        showAfterId="hero-end"
        hideAtId={CALL_FORM_ID}
      />

      <FaqSection
        emitSchema
        eyebrow={numbered[copy.faq.label]}
        title={copy.faq.title}
        items={gbpFaqs(price)}
      />

      <CallRequest
        id={CALL_FORM_ID}
        source={PATH}
        title={copy.call.title}
        picture={copy.call.picture}
      />
      <RelatedPages path={PATH} />
    </main>
  );
}
