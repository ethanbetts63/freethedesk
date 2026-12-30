import Image from 'next/image';
import Link from 'next/link';

import { FloatingPageCta } from '@/components/FloatingPageCta';
import { CallRequest } from '@/components/marketing/CallRequest';
import { CallRequestNudge } from '@/components/marketing/CallRequestNudge';
import { CaseStudyTeaser } from '@/components/marketing/CaseStudyTeaser';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero, secondaryLinkClassName } from '@/components/marketing/Hero';
import { HeroVideo } from '@/components/marketing/HeroVideo';
import { Introduction } from '@/components/marketing/Introduction';
import { RelatedPages } from '@/components/marketing/RelatedPages';
import { PageSchema } from '@/components/PageSchema';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { type PagePath } from '@/lib/pages';
import { numberSections } from '@/lib/sectionNumbers';
import { buildOneOffOffer, buildRecurringOffer } from '@/lib/seo';
import { getSiteSettingsServer, SERVICE_PRICE_FIELDS } from '@/lib/serverApi';
import {
  servicePrices,
  WEBSITE_HOSTING_MONTHLY,
  WEBSITE_PACKAGE_PRICES,
} from '@/lib/servicePricing';

import { WEBSITE_PLANS } from '../_lib/packages';
import type { WebsitePageCopy, WebsiteSectionCopy } from '../_lib/pageCopy';
import { WebsitePackages } from './WebsitePackages';

const CALL_FORM = '#page-cta';

/* The sections alternate sides, as /seo's do, every other one on white. */
const SECTION_LAYOUT = [
  { textSide: 'left', background: 'white' },
  { textSide: 'right', background: 'transparent' },
] as const;

/**
 * A section's picture: a guide illustration in its 3:2 frame, as the SEO page's picture is, or an
 * animated scene from the plugin's README, served as it is (next/image leaves an .svg unoptimized)
 * so its CSS animation runs, at its own square shape rather than cropped.
 */
function SectionPicture({ picture }: { picture: WebsiteSectionCopy['picture'] }) {
  if (typeof picture !== 'string') {
    return (
      <Image
        src={picture.src}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        unoptimized
        loading="lazy"
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="block h-auto w-full"
      />
    );
  }
  return (
    <Image
      src={picture}
      alt=""
      width={1536}
      height={1024}
      sizes="(min-width: 1024px) 55vw, 100vw"
      className="aspect-[3/2] h-auto w-full rounded-lg border border-border-default object-cover"
    />
  );
}

function SectionLink({ link }: { link: WebsiteSectionCopy['link'] }) {
  return (
    <Link
      className={secondaryLinkClassName}
      href={link.href}
      {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.label} <span>{link.newTab ? '↗' : '→'}</span>
    </Link>
  );
}

/** The case study's words, with its one phrase linked: light on the dark band, where FAQ links' blue would not read. */
function CaseStudyBody({ caseStudy }: { caseStudy: WebsitePageCopy['caseStudy'] }) {
  const { body, link } = caseStudy;
  const start = link ? body.toLowerCase().indexOf(link.phrase.toLowerCase()) : -1;
  if (!link || start === -1) return <p>{body}</p>;
  const end = start + link.phrase.length;
  return (
    <p>
      {body.slice(0, start)}
      <Link
        href={link.href}
        className="text-text-on-dark underline underline-offset-[3px] hover:opacity-70"
      >
        {body.slice(start, end)}
      </Link>
      {body.slice(end)}
    </p>
  );
}

/**
 * A website page (owner, 2026-11-21): three packages sold by what the site does rather than by
 * its page count, each card leading to a call rather than a checkout. Below the packages it is
 * /seo's page, section for section: the nudge, the centred introduction, three numbered sections,
 * the case study, the questions and the call-back form. The website page, the suburb pages, the
 * WordPress page and the tradie page are this with different words.
 */
export async function WebsiteLandingPage({
  path,
  copy,
}: {
  path: PagePath;
  copy: WebsitePageCopy;
}) {
  const prices = servicePrices(await getSiteSettingsServer(SERVICE_PRICE_FIELDS));
  /* The three packages, then the monthly fee every site pays once it is live. */
  const offers = [
    ...WEBSITE_PLANS.map((plan) =>
      buildOneOffOffer({
        price: WEBSITE_PACKAGE_PRICES[plan.code],
        name: `${plan.name} website package`,
      }),
    ),
    buildRecurringOffer({
      price: WEBSITE_HOSTING_MONTHLY.toFixed(2),
      unitText: 'MONTH',
      name: 'Website hosting and security updates',
    }),
  ].filter(Boolean) as object[];
  /* Section eyebrows in page order. */
  const numbered: Record<string, string> = numberSections([
    ...copy.sections.map((section) => section.label),
    copy.caseStudy.label,
    copy.faq.label,
  ]);

  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={path} serviceOffers={offers} />
      <Hero
        path={path}
        titleLines={copy.hero.titleLines}
        accentTitle={copy.hero.accentTitle}
        lead={copy.hero.lead}
        primaryHref="#packages"
        primaryLabel="See the packages"
        secondaryHref={CALL_FORM}
        secondaryLabel="Book a call"
        trustLine={copy.hero.trustLine}
        visual={
          copy.hero.video ? (
            <HeroVideo {...copy.hero.video} width={1080} height={1080} />
          ) : undefined
        }
      />

      <WebsitePackages copy={copy.packages} />

      <CallRequestNudge question={copy.nudge} href={CALL_FORM} />

      <Introduction
        id="website-overview"
        eyebrow={copy.introduction.eyebrow}
        spacing="tight"
        flushBottom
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
          description={section.description}
          visual={<SectionPicture picture={section.picture} />}
          textSide={SECTION_LAYOUT[index % 2].textSide}
          background={SECTION_LAYOUT[index % 2].background}
          spacing="joined"
          visualShape={typeof section.picture === 'string' ? 'wide' : 'square'}
          action={<SectionLink link={section.link} />}
        />
      ))}

      <CaseStudyTeaser
        eyebrow={numbered[copy.caseStudy.label]}
        title={copy.caseStudy.title}
        points={copy.caseStudy.points}
        primaryHref={CALL_FORM}
        primaryLabel="Book a call"
        showPrimaryAction={false}
      >
        <CaseStudyBody caseStudy={copy.caseStudy} />
      </CaseStudyTeaser>

      <FloatingPageCta
        label="Book a call"
        href={CALL_FORM}
        showAfterId="packages-end"
        hideAtId="page-cta"
      />

      <FaqSection
        emitSchema
        eyebrow={numbered[copy.faq.label]}
        title={copy.faq.title}
        items={copy.faq.items(prices)}
      />

      <CallRequest
        id="page-cta"
        source={path}
        title={copy.call.title}
        picture={copy.call.picture}
      />
      <RelatedPages path={path} />
    </main>
  );
}
