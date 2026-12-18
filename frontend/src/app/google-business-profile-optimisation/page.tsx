import type { Metadata } from 'next';

import { FloatingPageCta } from '@/components/FloatingPageCta';
import { CallRequest } from '@/components/marketing/CallRequest';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero } from '@/components/marketing/Hero';
import { HeroVideo } from '@/components/marketing/HeroVideo';
import { Introduction } from '@/components/marketing/Introduction';
import { RelatedPages } from '@/components/marketing/RelatedPages';
import { PageSchema } from '@/components/PageSchema';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { metadataFor } from '@/lib/pages';
import { numberSections } from '@/lib/sectionNumbers';

import { HowItWorks, ScenePicture, SectionLink } from './_components/GbpSections';
import { CALL_FORM, CALL_FORM_ID, GBP_COPY, gbpFaqs } from './_lib/copy';

const PATH = '/google-business-profile-optimisation';

/* The three scene sections alternate sides, the middle one on white. */
const SECTION_LAYOUT = [
  { textSide: 'left', background: 'transparent' },
  { textSide: 'right', background: 'white' },
  { textSide: 'left', background: 'transparent' },
] as const;

export const metadata: Metadata = metadataFor(PATH);

/**
 * A free Google Business Profile report (owner, 2026-12-17): the hero video, the introduction,
 * three square-scene sections, how it works, the questions and the call-back form, which takes the
 * website or profile link. The words are in `_lib/copy.ts`.
 */
export default function GoogleBusinessProfileOptimisationPage() {
  const copy = GBP_COPY;
  /* Section eyebrows in page order. */
  const numbered: Record<string, string> = numberSections([
    ...copy.sections.map((section) => section.label),
    copy.howItWorks.label,
    copy.faq.label,
  ]);

  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={PATH} />
      <Hero
        path={PATH}
        titleLines={copy.hero.titleLines}
        accentTitle={copy.hero.accentTitle}
        lead={copy.hero.lead}
        primaryHref={CALL_FORM}
        primaryLabel="Get my free report"
        secondaryHref={`#${copy.howItWorks.id}`}
        secondaryLabel="How it works"
        trustLine={copy.hero.trustLine}
        endId="hero-end"
        showRating={false}
        visual={<HeroVideo {...copy.hero.video} width={1080} height={1080} />}
      />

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
          action={'link' in section ? <SectionLink {...section.link} /> : undefined}
        />
      ))}

      <HowItWorks eyebrow={numbered[copy.howItWorks.label]} />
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
        items={gbpFaqs()}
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
