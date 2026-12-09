import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { CtaButton } from '@/components/CtaButton';
import Eyebrow from '@/components/common/eyebrow';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero, secondaryLinkClassName } from '@/components/marketing/Hero';
import { IndexedFeatureSection } from '@/components/marketing/IndexedFeatureSection';
import { PageSchema } from '@/components/PageSchema';
import { SectionHeader } from '@/components/SectionHeader';
import StructuredDataScript from '@/components/seo/StructuredDataScript';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { TrafficLights } from '@/components/visuals/chrome';
import { SiteShot } from '@/components/visuals/SiteShot';
import { metadataFor, STATIC_PAGES } from '@/lib/pages';
import { numberSections } from '@/lib/sectionNumbers';
import { buildSoftwareApplicationSchema } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { CopyCommand } from './_components/CopyCommand';
import {
  CATALOGUE_URL,
  EVIDENCE,
  EXAMPLE,
  FAQS,
  FEATURES,
  HERO,
  INSTALL_COMMAND,
  INSTALL_STEPS,
  ISSUES_URL,
  LICENCE_URL,
  NOT,
  PRIVACY,
  REPO_URL,
  REQUIREMENTS,
  STARTS,
  STEPS,
  SUPPORT,
} from './_lib/copy';

const PATH = '/seo-website-redesign';

export const metadata: Metadata = metadataFor(PATH);

/*
 * Laid out the way plugin and developer-tool pages are (owner, 2026-12-09): the promise and the
 * install command first, then what it does, how it works, how to start, an example, what it sends,
 * what it isn't, questions and where to get help. In this site's own sections and voice.
 */
const sections = numberSections([
  'What it does',
  'The evidence',
  'How it works',
  'Install',
  'Example',
  'Privacy',
  "What it isn't",
  'Questions',
] as const);

/** An outside link: a new tab, since the reader comes back here. */
const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** A split section's words when there is more than one paragraph: the section sets the first and last flush. */
function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-col gap-m">
      {items.map((paragraph) => (
        <p key={paragraph} className="m-0">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/** The install command under the hero's lead, where a developer tool's page puts it. */
function HeroInstall() {
  return (
    <div className="flex flex-col gap-xs">
      <Eyebrow size="sm" tone="muted">
        Install in Claude Code
      </Eyebrow>
      <CopyCommand command={INSTALL_COMMAND} />
    </div>
  );
}

/**
 * The terminal's indents as hanging indents, so a line that wraps on a phone lines up under its
 * own start instead of under the margin. Complete class strings: Tailwind reads only literals.
 */
const INDENTS: Record<number, string> = { 0: '', 2: 'pl-m', 4: 'pl-xl' };

/** One catalogue check as the plugin prints it, in a terminal window. */
function CheckOutput() {
  return (
    <figure className="m-0 overflow-hidden rounded-md border border-border-strong bg-surface-dark shadow-block-s">
      <div className="flex h-[32px] items-center gap-2xs border-b border-border-on-dark px-s">
        <TrafficLights tone="[&>i]:bg-border-on-dark-strong" />
        <span className="mx-auto text-caption text-text-on-dark-subtle">Terminal</span>
      </div>
      <pre className="m-0 p-l text-caption leading-relaxed whitespace-normal text-text-on-dark-muted sm:text-body-sm">
        <code className="[overflow-wrap:anywhere]">
          <span className="block text-text-on-dark">$ {EVIDENCE.sample.command}</span>
          {EVIDENCE.sample.output.map((line) => {
            const indent = line.length - line.trimStart().length;
            return (
              <span key={line} className={cn('block', INDENTS[indent])}>
                {line.trim()}
              </span>
            );
          })}
        </code>
      </pre>
      <figcaption className="sr-only">
        One check from the plugin&apos;s catalogue, printed in full with its sources.
      </figcaption>
    </figure>
  );
}

/**
 * The open-source Claude Code plugin, `seo-website-redesign`. Free, so nothing here is for sale:
 * no prices, no call-back form and no rating badge. The facts are the plugin's own; see the
 * header of `_lib/copy.ts`.
 */
export default function SeoWebsiteRedesignPage() {
  const software = buildSoftwareApplicationSchema({
    path: PATH,
    name: 'seo-website-redesign',
    description: STATIC_PAGES[PATH].description,
    operatingSystem: 'macOS, Windows, Linux',
    softwareRequirements: REQUIREMENTS,
    license: LICENCE_URL,
    sameAs: [REPO_URL],
  });

  return (
    <main className="bg-surface-page text-text-secondary">
      <PageSchema path={PATH} />
      <StructuredDataScript structuredData={software} />

      <Hero
        path={PATH}
        titleLines={HERO.titleLines}
        accentTitle={HERO.accentTitle}
        lead={HERO.lead}
        showRating={false}
        beforeActions={<HeroInstall />}
        primaryHref="#how-it-works"
        primaryLabel="See how it works"
        secondaryHref={REPO_URL}
        secondaryLabel="View on GitHub"
        secondaryNewTab
        trustLine={HERO.trustLine}
      />

      <div className="pt-section">
        <IndexedFeatureSection
          id="what-it-does"
          eyebrow={sections['What it does']}
          title={FEATURES.title}
          accentTitle={FEATURES.accentTitle}
          lead={FEATURES.lead}
          items={FEATURES.items}
        />
      </div>

      <SplitFeatureSection
        id="evidence"
        eyebrow={sections['The evidence']}
        title={EVIDENCE.title}
        accentTitle={EVIDENCE.accentTitle}
        description={<Paragraphs items={EVIDENCE.paragraphs} />}
        visual={<CheckOutput />}
        background="tint"
        action={
          <a className={secondaryLinkClassName} href={CATALOGUE_URL} {...outside}>
            Read the catalogue <span>↗</span>
          </a>
        }
      />

      <section id="how-it-works" className="py-section" aria-labelledby="how-it-works-title">
        <div className="site-shell">
          <div className="max-w-[860px]">
            <SectionHeader
              eyebrow={sections['How it works']}
              title={STEPS.title}
              accentTitle={STEPS.accentTitle}
              size="display-md"
              titleId="how-it-works-title"
            />
            <p className="mt-l mb-0 max-w-[720px] text-lead leading-[1.75] text-text-muted">
              {STEPS.lead}
            </p>
          </div>
          <ol className="m-0 mt-2xl grid list-none grid-cols-1 gap-x-xl p-0 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.items.map(([title, body], index) => (
              <li key={title} className="border-t border-border-default pt-l pb-xl">
                <span className="block text-label font-black tracking-label-wide text-action-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="m-0 mt-xs text-title-sm tracking-[-0.035em] text-text-primary">
                  {title}
                </h3>
                <p className="m-0 mt-xs max-w-[42ch] text-body leading-relaxed text-text-muted">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="install" className="bg-surface-tint py-section" aria-labelledby="install-title">
        <div className="site-shell grid grid-cols-1 gap-split lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="min-w-0">
            <SectionHeader
              eyebrow={sections.Install}
              title="Install it,"
              accentTitle="then start a preview"
              size="display-sm"
              titleBreak="always"
              titleId="install-title"
            />
            <p className="mt-ml mb-m max-w-[440px] text-lead leading-[1.74] text-text-muted">
              In Claude Code, run:
            </p>
            <CopyCommand command={INSTALL_COMMAND} />
            <p className="mt-l mb-m max-w-[440px] text-body leading-relaxed text-text-muted">
              Or in two steps, the marketplace first:
            </p>
            <div className="flex flex-col gap-xs">
              {INSTALL_STEPS.map((command) => (
                <CopyCommand key={command} command={command} />
              ))}
            </div>
            <p className="mt-l mb-0 max-w-[440px] text-body leading-relaxed text-text-muted">
              <strong className="font-strong text-text-secondary">You need</strong> {REQUIREMENTS}.
            </p>
          </div>
          <div className="min-w-0">
            <div className="mb-m">
              <Eyebrow size="sm" tone="muted">
                Then start with one of three commands
              </Eyebrow>
            </div>
            <ul className="m-0 flex list-none flex-col gap-m p-0">
              {STARTS.map((start) => (
                <li
                  key={start.name}
                  className="rounded-md border border-border-default bg-surface-page p-m sm:p-l"
                >
                  <h3 className="m-0 text-title-sm tracking-[-0.035em] text-text-primary">
                    {start.name}
                  </h3>
                  <p className="mt-xs mb-m text-body leading-relaxed text-text-muted">
                    {start.body}
                  </p>
                  <CopyCommand command={start.command} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SplitFeatureSection
        id="example"
        eyebrow={sections.Example}
        title={EXAMPLE.title}
        accentTitle={EXAMPLE.accentTitle}
        description={<Paragraphs items={EXAMPLE.paragraphs} />}
        textSide="right"
        visual={
          /* Room under the window for the phone's overhang, as the case studies leave it. */
          <div className="pb-xl sm:pb-2xl">
            <SiteShot
              url={EXAMPLE.url}
              caption="The made-up example business's home page, built by the plugin"
              desktop={
                <Image
                  src={EXAMPLE.desktop.src}
                  alt={EXAMPLE.desktop.alt}
                  width={EXAMPLE.desktop.width}
                  height={EXAMPLE.desktop.height}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              }
              phone={
                <Image
                  src={EXAMPLE.phone.src}
                  alt={EXAMPLE.phone.alt}
                  width={EXAMPLE.phone.width}
                  height={EXAMPLE.phone.height}
                  sizes="(min-width: 1024px) 14vw, 25vw"
                />
              }
            />
          </div>
        }
        action={
          <a
            className={secondaryLinkClassName}
            href={`${REPO_URL}/tree/main/template`}
            {...outside}
          >
            See the template <span>↗</span>
          </a>
        }
      />

      <section
        id="privacy"
        className="bg-surface-dark py-section text-text-on-dark"
        aria-labelledby="privacy-title"
      >
        <div className="site-shell grid grid-cols-1 gap-split lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="min-w-0">
            <SectionHeader
              eyebrow={sections.Privacy}
              title={PRIVACY.title}
              accentTitle={PRIVACY.accentTitle}
              size="display-sm"
              titleBreak="always"
              titleId="privacy-title"
              onDark
            />
            <p className="mt-ml mb-0 max-w-[440px] text-lead leading-[1.74] text-text-on-dark-muted">
              {PRIVACY.lead}
            </p>
          </div>
          <div className="min-w-0">
            <dl className="m-0 border-t border-border-on-dark">
              {PRIVACY.fetches.map(([term, detail]) => (
                <div
                  key={term}
                  className="border-b border-border-on-dark py-l sm:grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-l"
                >
                  <dt className="text-body font-strong text-text-on-dark">{term}</dt>
                  <dd className="m-0 mt-xs text-body leading-relaxed text-text-on-dark-muted sm:mt-0">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-xl grid grid-cols-1 gap-m sm:grid-cols-2">
              {PRIVACY.notes.map(([title, body]) => (
                <div key={title} className="rounded-md border border-border-on-dark p-l">
                  <h3 className="m-0 text-lead font-strong text-text-on-dark">{title}</h3>
                  <p className="mt-xs mb-0 text-body leading-relaxed text-text-on-dark-muted">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="what-it-isnt" className="py-section" aria-labelledby="what-it-isnt-title">
        <div className="site-shell">
          <SectionHeader
            eyebrow={sections["What it isn't"]}
            title={NOT.title}
            accentTitle={NOT.accentTitle}
            size="display-md"
            titleId="what-it-isnt-title"
          />
          <ul className="m-0 mt-2xl grid list-none grid-cols-1 gap-xl p-0 md:grid-cols-2">
            {NOT.items.map(([title, body]) => (
              <li key={title} className="border-l-2 border-action-primary pl-l">
                <h3 className="m-0 text-title-sm tracking-[-0.035em] text-text-primary">{title}</h3>
                <p className="mt-xs mb-0 max-w-[52ch] text-body leading-relaxed text-text-muted">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        emitSchema
        id="questions"
        eyebrow={sections.Questions}
        title="The plugin: common questions."
        items={FAQS}
      />

      <section id="support" className="py-section" aria-labelledby="support-title">
        <div className="site-shell">
          <div className="grid grid-cols-1 items-center gap-xl rounded-md border border-border-default bg-surface-tint p-xl lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="min-w-0">
              <SectionHeader eyebrow="Support" title={SUPPORT.title} titleId="support-title" />
              <p className="mt-m mb-0 max-w-[56ch] text-lead leading-relaxed text-text-muted">
                {SUPPORT.body}
              </p>
            </div>
            <div className="flex flex-col items-start gap-l">
              <CtaButton href={ISSUES_URL} {...outside}>
                Open an issue on GitHub
              </CtaButton>
              <Link className={secondaryLinkClassName} href="/contact">
                Contact us <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
