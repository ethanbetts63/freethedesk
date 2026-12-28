import type { Metadata } from 'next';
import { Fragment } from 'react';

import { ScenePicture } from '@/app/claude-developer-australia/_components/ClaudeSections';
import { FloatingPageCta } from '@/components/FloatingPageCta';
import { CallRequest } from '@/components/marketing/CallRequest';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero } from '@/components/marketing/Hero';
import { RelatedPages } from '@/components/marketing/RelatedPages';
import { PageSchema } from '@/components/PageSchema';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { metadataFor } from '@/lib/pages';
import { numberSections } from '@/lib/sectionNumbers';

import { HowItWorks } from './_components/BitwardenSections';
import { SetUpPackages } from './_components/SetUpPackages';
import {
  CALL,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  SECTIONS,
  SET_UP_OFFERS,
  TRADEMARK_NOTICE,
} from './_lib/copy';

const PATH = '/bitwarden-setup-for-business';
const CALL_FORM = '#page-cta';

/* The three scene sections alternate sides. */
const TEXT_SIDES = ['left', 'right', 'left'] as const;

export const metadata: Metadata = metadataFor(PATH);

/* Section eyebrows in page order. */
const numbered: Record<string, string> = numberSections([
  HOW_IT_WORKS.label,
  ...SECTIONS.map((section) => section.label),
  FAQ.label,
]);

/**
 * Setting up the Bitwarden password manager for a small business (owner, 2026-12-28): the hero and
 * its scene, the prices, how it works, three scene sections, the questions and the call-back form.
 * Its sections on our access and on the plans were taken out (owner, 2026-12-28). The words and
 * the prices are in `_lib/copy.ts`.
 */
export default function BitwardenSetUpPage() {
  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={PATH} serviceOffers={SET_UP_OFFERS} />
      <Hero
        path={PATH}
        titleLines={[
          <Fragment key="name">
            {HERO.titleName}
            <sup className="relative top-[-1em] align-baseline text-title-sm tracking-normal">
              ®
            </sup>{' '}
            {HERO.titleRest}
          </Fragment>,
        ]}
        accentTitle={HERO.accentTitle}
        lead={HERO.lead}
        primaryHref={CALL_FORM}
        primaryLabel="Book a call"
        secondaryHref="#packages"
        secondaryLabel="See the prices"
        trustLine={HERO.trustLine}
        visual={<ScenePicture scene={HERO.scene} eager />}
      />

      <SetUpPackages />

      <HowItWorks eyebrow={numbered[HOW_IT_WORKS.label]} />

      {SECTIONS.map((section, index) => (
        <SplitFeatureSection
          key={section.id}
          id={section.id}
          eyebrow={numbered[section.label]}
          title={section.title}
          accentTitle={section.accentTitle}
          description={<p>{section.description}</p>}
          visual={<ScenePicture scene={section.scene} />}
          textSide={TEXT_SIDES[index]}
          spacing="joined"
          visualShape="square"
        />
      ))}

      <FloatingPageCta
        label="Book a call"
        href={CALL_FORM}
        showAfterId="packages-end"
        hideAtId="page-cta"
      />

      <FaqSection emitSchema eyebrow={numbered[FAQ.label]} title={FAQ.title} items={FAQ.items} />

      <CallRequest id="page-cta" source={PATH} title={CALL.title} picture={CALL.picture} />
      <RelatedPages path={PATH} />
      <p className="site-shell pb-xl text-body-sm text-text-muted">{TRADEMARK_NOTICE}</p>
    </main>
  );
}
