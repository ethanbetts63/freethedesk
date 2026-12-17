import type { Metadata } from 'next';

import { FloatingPageCta } from '@/components/FloatingPageCta';
import { CallRequest } from '@/components/marketing/CallRequest';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero } from '@/components/marketing/Hero';
import { RelatedPages } from '@/components/marketing/RelatedPages';
import { PageSchema } from '@/components/PageSchema';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { metadataFor } from '@/lib/pages';
import { numberSections } from '@/lib/sectionNumbers';

import {
  ConnectorPanel,
  DataRules,
  HowItWorks,
  PluginExample,
  ScenePicture,
  SectionLink,
} from './_components/ClaudeSections';
import {
  ANATOMY,
  APPROVE,
  CALL,
  CALL_FORM,
  CLAUDE_SCENES,
  CONNECTORS,
  DATA,
  EXAMPLE,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  TESTED,
} from './_lib/copy';

const PATH = '/claude-developer-australia';

export const metadata: Metadata = metadataFor(PATH);

const sections = numberSections([
  ANATOMY.label,
  CONNECTORS.label,
  EXAMPLE.label,
  APPROVE.label,
  TESTED.label,
  DATA.label,
  HOW_IT_WORKS.label,
  FAQ.label,
] as const);

/**
 * Custom Claude workflow development for Australian businesses (owner, 2026-12-17), laid out after
 * the research's outline (redesigns/.notes/ideas/claude-developer-exemplars.md): the hero and its
 * scene, what a workflow is, MCP connectors, the owner's own plugin as the working example,
 * approval, testing, Australian data rules, how it works, questions and the call-back form. The
 * short-version box, the jobs grid and the fit lists were cut before launch (owner, 2026-12-17). Square scenes sit beside the words as on
 * /website-development. Not in the main menu; /automation links here. The words are in
 * `_lib/copy.ts`.
 */
export default function ClaudeDeveloperAustraliaPage() {
  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={PATH} />
      <Hero
        path={PATH}
        titleLines={HERO.titleLines}
        accentTitle={HERO.accentTitle}
        lead={HERO.lead}
        primaryHref={CALL_FORM}
        primaryLabel="Book a call"
        secondaryHref={`#${ANATOMY.id}`}
        secondaryLabel="What is a workflow?"
        trustLine={HERO.trustLine}
        endId="hero-end"
        visual={<ScenePicture scene={CLAUDE_SCENES.hero} eager />}
      />

      <SplitFeatureSection
        id={ANATOMY.id}
        eyebrow={sections[ANATOMY.label]}
        title={ANATOMY.title}
        accentTitle={ANATOMY.accentTitle}
        description={<p>{ANATOMY.description}</p>}
        bullets={ANATOMY.bullets}
        visual={<ScenePicture scene={CLAUDE_SCENES.anatomy} />}
        textSide="left"
        spacing="joined"
        visualShape="square"
      />

      <SplitFeatureSection
        id={CONNECTORS.id}
        eyebrow={sections[CONNECTORS.label]}
        title={CONNECTORS.title}
        accentTitle={CONNECTORS.accentTitle}
        description={<p>{CONNECTORS.description}</p>}
        visual={<ConnectorPanel />}
        textSide="right"
        background="white"
        spacing="joined"
      />

      <PluginExample eyebrow={sections[EXAMPLE.label]} />

      <SplitFeatureSection
        id={APPROVE.id}
        eyebrow={sections[APPROVE.label]}
        title={APPROVE.title}
        accentTitle={APPROVE.accentTitle}
        description={<p>{APPROVE.description}</p>}
        visual={<ScenePicture scene={CLAUDE_SCENES.approve} />}
        textSide="right"
        spacing="joined"
        visualShape="square"
        action={<SectionLink href={CALL_FORM} label="Talk it through" />}
      />

      <SplitFeatureSection
        id={TESTED.id}
        eyebrow={sections[TESTED.label]}
        title={TESTED.title}
        accentTitle={TESTED.accentTitle}
        description={<p>{TESTED.description}</p>}
        visual={<ScenePicture scene={CLAUDE_SCENES.scorecard} />}
        textSide="left"
        spacing="joined"
        visualShape="square"
      />

      <DataRules eyebrow={sections[DATA.label]} />
      <HowItWorks eyebrow={sections[HOW_IT_WORKS.label]} />

      <FloatingPageCta
        label="Book a call"
        href={CALL_FORM}
        showAfterId="hero-end"
        hideAtId="page-cta"
      />

      <FaqSection emitSchema eyebrow={sections[FAQ.label]} title={FAQ.title} items={FAQ.items} />

      <CallRequest id="page-cta" source={PATH} title={CALL.title} />
      <RelatedPages path={PATH} />
    </main>
  );
}
