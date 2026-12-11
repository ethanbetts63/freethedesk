import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import Eyebrow from '@/components/common/eyebrow';
import { Hero, secondaryLinkClassName } from '@/components/marketing/Hero';
import { PageSchema } from '@/components/PageSchema';
import { SectionHeader } from '@/components/SectionHeader';
import StructuredDataScript from '@/components/seo/StructuredDataScript';
import { TrafficLights } from '@/components/visuals/chrome';
import { SiteShot } from '@/components/visuals/SiteShot';
import { focusRingClassName } from '@/lib/controlState';
import { metadataFor, STATIC_PAGES } from '@/lib/pages';
import { buildSoftwareApplicationSchema } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { CopyCommand } from './_components/CopyCommand';
import {
  ABOUT,
  CATALOGUE_URL,
  DEMO,
  EVIDENCE,
  EXAMPLES,
  FAQS,
  HERO,
  INSTALL,
  INSTALL_COMMAND,
  INSTALL_STEPS,
  ISSUES_URL,
  LICENCE_URL,
  PANEL,
  PRINCIPLES,
  REPO_URL,
  REQUIREMENTS,
  SAMPLE_OUTPUT_URL,
  SCENES,
  STARTS,
  STATS,
  STEPS,
  SUPPORT,
} from './_lib/copy';

const PATH = '/b2c-seo-website-builder';

export const metadata: Metadata = metadataFor(PATH);

/*
 * Laid out after AgricIDaniel's tool pages (owner, 2026-12-11): the hero with the install; then,
 * beside a sticky install panel, a demo, the install and first run in three steps, the numbers,
 * one before and after, the plugin's five beliefs, the evidence, the questions phrased as searches,
 * and a plain "About" paragraph; then the install band. Four animated scenes open their sections
 * as in the README: the terminal the install, the photos the before and after, the evidence the
 * evidence, and the agents the About paragraph, which says what a run does. The words and their
 * sources are in `_lib/copy.ts`. Free, so nothing here is for sale: no prices, no call-back form and
 * no rating badge.
 */

const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

const onDarkLinkClassName =
  'inline-flex min-h-[var(--tap-min)] items-center gap-s border-b border-text-on-dark py-2xs text-body font-heavy text-text-on-dark sm:min-h-0';

function BodySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-2xl">
      <h2
        id={id}
        className="m-0 border-b border-border-default pb-xs text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary"
      >
        {title}
      </h2>
      <div className="mt-m flex flex-col gap-m">{children}</div>
    </section>
  );
}

/**
 * An animated scene that opens the section it illustrates, as the plugin's README opens the same
 * sections. The SVG is served as it is (next/image leaves an .svg unoptimized), so its CSS animation
 * runs in the <img>; the width and height hold its space, and it scales to the column.
 */
function Scene({ scene }: { scene: (typeof SCENES)[keyof typeof SCENES] }) {
  return (
    <Image
      src={scene.src}
      alt={scene.alt}
      width={1200}
      height={420}
      unoptimized
      loading="lazy"
      sizes="(min-width: 1024px) 55vw, 100vw"
      className="block h-auto w-full"
    />
  );
}

function BodyText({ children }: { children: ReactNode }) {
  return <p className="m-0 text-body leading-[1.75] text-text-secondary">{children}</p>;
}

/**
 * The panel beside the body: what the plugin is and what a run gives you first, then the install
 * and GitHub. It sticks below the header from a laptop up, which `main`'s clip must let it do (see
 * the page's `main`); on a phone it follows the body.
 */
function InstallPanel() {
  return (
    <div className="rounded-md border border-border-default bg-surface-page p-l shadow-block-s">
      <p className="m-0 text-label font-strong tracking-label-tight text-action-primary uppercase">
        {PANEL.eyebrow}
      </p>
      <p className="m-0 mt-2xs text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary">
        {PANEL.title}
      </p>
      <div className="mt-l">
        <CopyCommand command={INSTALL_COMMAND} />
      </div>
      <a
        href={REPO_URL}
        {...outside}
        className="mt-xs inline-flex min-h-[var(--tap-min)] w-full items-center justify-center gap-s border border-border-strong bg-surface-page px-ml py-s text-label font-strong tracking-label-tight text-text-primary uppercase transition-colors duration-200 hover:bg-surface-tint"
      >
        View on GitHub <span aria-hidden="true">↗</span>
      </a>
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

const INDENTS: Record<number, string> = { 0: '', 2: 'pl-m', 4: 'pl-xl' };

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
 * The demo slot, right under the hero as AgricIDaniel's pages have it: a 16:9 frame with the
 * Kentia Pools after as its poster, labelled as the clip still to record. Swap in a <video> once
 * the clip exists.
 */
function Demo() {
  return (
    <section aria-labelledby={DEMO.id}>
      <h2 id={DEMO.id} className="sr-only">
        {DEMO.title}
      </h2>
      <figure className="relative m-0 aspect-video overflow-hidden rounded-md border-2 border-dashed border-action-primary bg-surface-dark shadow-block-s">
        <Image
          src={DEMO.poster.src}
          alt={DEMO.poster.alt}
          width={DEMO.poster.width}
          height={DEMO.poster.height}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="h-full w-full object-cover object-top opacity-40"
        />
        <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-s p-l text-center">
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-circle bg-action-primary text-lead text-text-on-dark"
          >
            ▶
          </span>
          <span className="max-w-[440px] rounded-xs bg-surface-dark px-m py-xs text-body-sm font-strong text-text-on-dark">
            {DEMO.placeholder}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

/** The number beside a step, as the live page's Flows numbers its steps. */
function StepNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-8 flex-none items-center justify-center rounded-circle bg-action-primary text-label font-black text-text-on-dark"
    >
      {n}
    </span>
  );
}

/** The commands that skip the start's questions, for a reader who knows what they want. */
function Shortcuts({ className }: { className?: string }) {
  return (
    <div className={cn('border-l-2 border-border-strong pl-m', className)}>
      <h3 className="m-0 text-body font-strong text-text-primary">{STEPS.shortcuts.title}</h3>
      <ul className="m-0 mt-s flex list-none flex-col gap-s p-0">
        {STEPS.shortcuts.items.map(([name, command]) => (
          <li key={command}>
            <p className="m-0 mb-2xs text-body-sm text-text-muted">{name}</p>
            <CopyCommand command={command} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Steps() {
  return (
    <BodySection id={STEPS.id} title={STEPS.title}>
      <Scene scene={SCENES.terminal} />
      <ol className="m-0 flex list-none flex-col gap-l p-0">
        {STEPS.items.map((step, index) => (
          <li key={step.title} className="flex items-start gap-s">
            <StepNumber n={index + 1} />
            <div className="min-w-0 flex-1 pt-3xs">
              <h3 className="m-0 text-lead font-strong text-text-primary">{step.title}</h3>
              <p className="mt-2xs mb-0 text-body leading-relaxed text-text-secondary">
                {step.text}
              </p>
              <div className="mt-s">
                <CopyCommand command={step.command} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <Shortcuts />
    </BodySection>
  );
}

/** The numbers band, as a row of tiles in the body's column, dated. */
function Stats() {
  return (
    <section aria-label="The plugin in numbers" className="mt-2xl">
      <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border-default bg-border-default sm:grid-cols-5">
        {STATS.items.map(([figure, label]) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end gap-3xs bg-surface-tint p-m last:col-span-2 sm:last:col-span-1"
          >
            <dt className="text-label font-strong tracking-label-tight text-text-muted uppercase">
              {label}
            </dt>
            <dd className="m-0 text-title-sm leading-none font-strong tracking-[-0.035em] text-text-primary">
              {figure}
            </dd>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-xs text-body-sm text-text-muted">
        <time dateTime={STATS.checked.dateTime}>{STATS.checked.label}</time>
      </p>
    </section>
  );
}

/** The plugin's five beliefs, numbered: the owner's philosophy, said plainly. */
function Principles() {
  return (
    <BodySection id={PRINCIPLES.id} title={PRINCIPLES.title}>
      <ol className="m-0 flex list-none flex-col p-0">
        {PRINCIPLES.items.map(([belief, detail], index) => (
          <li
            key={belief}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-m border-b border-border-default py-m first:pt-0 last:border-b-0"
          >
            <span
              aria-hidden="true"
              className="text-title-sm leading-tight font-strong tracking-[-0.035em] text-action-primary tabular-nums"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="m-0 text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary">
                {belief}
              </h3>
              <p className="mt-xs mb-0 text-body leading-relaxed text-text-secondary">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </BodySection>
  );
}

function Evidence() {
  return (
    <BodySection id={EVIDENCE.id} title={EVIDENCE.title}>
      <Scene scene={SCENES.evidence} />
      {EVIDENCE.paragraphs.map((paragraph) => (
        <BodyText key={paragraph}>{paragraph}</BodyText>
      ))}
      <CheckOutput />
      <div>
        <a className={secondaryLinkClassName} href={CATALOGUE_URL} {...outside}>
          Read all 104 checks <span aria-hidden="true">↗</span>
        </a>
      </div>
    </BodySection>
  );
}

/** The questions' FAQPage data, from the same items the page shows. */
const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

/** The questions in the body's column, drawn as the site's FAQ band draws them. */
function Questions() {
  return (
    <BodySection id="questions" title="Common questions">
      <StructuredDataScript structuredData={FAQ_SCHEMA} />
      <div className="-mt-m">
        {FAQS.map((item) => (
          <details key={item.question} className="group border-b border-border-default">
            {/* Both marker rules: the WebKit one covers Safari. */}
            <summary
              className={cn(
                'flex cursor-pointer list-none items-center justify-between gap-m py-m marker:hidden [&::-webkit-details-marker]:hidden',
                focusRingClassName,
                'focus-visible:outline-offset-4',
              )}
            >
              <h3 className="m-0 text-lead font-strong text-text-primary">{item.question}</h3>
              <span
                aria-hidden="true"
                className="h-0 w-0 flex-none border-x-[6px] border-t-[7px] border-x-transparent border-t-action-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="-mt-1 mb-m text-body leading-[1.72] text-text-secondary">{item.answer}</p>
          </details>
        ))}
      </div>
    </BodySection>
  );
}

/** The plain summary at the foot of the body, in the words people search for the plugin by. */
function About() {
  return (
    <BodySection id={ABOUT.id} title={ABOUT.title}>
      <Scene scene={SCENES.team} />
      <BodyText>{ABOUT.text}</BodyText>
    </BodySection>
  );
}

/** The body: its sections beside the install panel. */
function Body() {
  return (
    <section className="py-section" aria-label="About the plugin">
      <div className="site-shell grid items-start gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)] lg:gap-split">
        <div className="max-w-measure-wide min-w-0">
          <Demo />
          <Steps />
          <Stats />
          <BodySection id="before-and-after" title="What does a redesign look like?">
            <Scene scene={SCENES.photos} />
            <LeadExample />
          </BodySection>
          <Principles />
          <Evidence />
          <Questions />
          <About />
        </div>

        <aside
          aria-label="Install the plugin"
          className="min-w-0 lg:sticky lg:top-[calc(var(--header-height-lg)+var(--space-l))]"
        >
          <InstallPanel />
        </aside>
      </div>
    </section>
  );
}

type ExampleItem = (typeof EXAMPLES.items)[number];

function ExampleSide({
  label,
  side,
}: {
  label: string;
  side: ExampleItem['shots']['before' | 'after'];
}) {
  return (
    <div className="min-w-0">
      <Eyebrow size="sm" tone="muted">
        {label}
      </Eyebrow>
      <div className="mt-xs pb-xl sm:pb-2xl">
        <SiteShot
          url={side.url}
          caption={side.desktop.alt}
          desktop={
            <Image
              src={side.desktop.src}
              alt={side.desktop.alt}
              width={side.desktop.width}
              height={side.desktop.height}
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          }
          phone={
            <Image
              src={side.phone.src}
              alt={side.phone.alt}
              width={side.phone.width}
              height={side.phone.height}
              sizes="(min-width: 768px) 12vw, 25vw"
            />
          }
        />
      </div>
      <a className={cn(secondaryLinkClassName, 'mt-m')} href={side.href} {...outside}>
        Open the {label.toLowerCase()} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

function ExamplePair({ item, className }: { item: ExampleItem; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-xl md:grid-cols-2', className)}>
      <ExampleSide label="Before" side={item.shots.before} />
      <ExampleSide label="After" side={item.shots.after} />
    </div>
  );
}

const LEAD_EXAMPLE =
  EXAMPLES.items.find((item) => item.name === 'Kentia Pools') ?? EXAMPLES.items[0];

function LeadExample() {
  return (
    <div>
      <div role="group" aria-label={`${LEAD_EXAMPLE.name}, before and after`}>
        <ExamplePair item={LEAD_EXAMPLE} />
      </div>
    </div>
  );
}

function InstallBand() {
  return (
    <section id="install" className="py-section" aria-labelledby="install-title">
      <div className="site-shell">
        <div className="grid grid-cols-1 gap-xl rounded-md bg-surface-dark p-l text-text-on-dark sm:p-xl lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-2xl lg:p-2xl">
          <div className="min-w-0">
            <SectionHeader
              eyebrow="Install"
              title={INSTALL.title}
              accentTitle={INSTALL.accentTitle}
              size="display-sm"
              titleBreak="always"
              titleId="install-title"
              onDark
            />
            <p className="mt-ml mb-0 max-w-[440px] text-lead leading-[1.7] text-text-on-dark-muted">
              {INSTALL.lead}
            </p>
            <p className="mt-m mb-0 max-w-[440px] text-body leading-relaxed text-text-on-dark-muted">
              <strong className="font-strong text-text-on-dark">You need</strong> {REQUIREMENTS}.
            </p>
            <div className="mt-xl border-t border-border-on-dark pt-l">
              <h3 className="m-0 text-lead font-strong text-text-on-dark">{SUPPORT.title}</h3>
              <p className="mt-xs mb-0 max-w-[440px] text-body leading-relaxed text-text-on-dark-muted">
                {SUPPORT.body}
              </p>
              <div className="mt-l flex flex-wrap items-center gap-x-l gap-y-s">
                <a className={onDarkLinkClassName} href={ISSUES_URL} {...outside}>
                  Open an issue <span aria-hidden="true">↗</span>
                </a>
                <Link className={onDarkLinkClassName} href="/contact">
                  Contact us <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-md bg-surface-page p-m text-text-secondary sm:p-xl">
            <Eyebrow size="sm" tone="muted">
              In Claude Code, run
            </Eyebrow>
            <div className="mt-xs">
              <CopyCommand command={INSTALL_COMMAND} />
            </div>
            <p className="mt-m mb-xs text-body-sm text-text-muted">Or the marketplace first:</p>
            <div className="flex flex-col gap-xs">
              {INSTALL_STEPS.map((command) => (
                <CopyCommand key={command} command={command} />
              ))}
            </div>

            <div className="mt-xl border-t border-border-default pt-l">
              <Eyebrow size="sm" tone="muted">
                Then start with
              </Eyebrow>
              <h3 className="m-0 mt-m mb-xs text-body font-strong text-text-primary">
                {STARTS.main.name}
              </h3>
              <CopyCommand command={STARTS.main.command} />
              <Shortcuts className="mt-l" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The open-source Claude Code plugin, `b2c-seo-website-builder`. The facts are the plugin's own;
 * see the header of `_lib/copy.ts`.
 */
export default function SeoWebsiteRedesignPage() {
  const software = buildSoftwareApplicationSchema({
    path: PATH,
    name: 'b2c-seo-website-builder',
    description: STATIC_PAGES[PATH].description,
    operatingSystem: 'macOS, Windows, Linux',
    softwareRequirements: REQUIREMENTS,
    license: LICENCE_URL,
    sameAs: [REPO_URL],
  });

  return (
    /*
     * `main` clips its overflow site-wide (styles/base.css), and a clipping box is a scroll
     * container, so the install panel could not stick inside it. `clip` on the sideways axis alone
     * still trims the hero's artwork but makes no scroll container, as the guides' contents list does.
     */
    <main className="overflow-x-clip overflow-y-visible bg-surface-page text-text-secondary">
      <PageSchema path={PATH} />
      <StructuredDataScript structuredData={software} />

      <Hero
        path={PATH}
        titleLines={HERO.titleLines}
        accentTitle={HERO.accentTitle}
        lead={HERO.lead}
        showRating={false}
        beforeActions={<HeroInstall />}
        primaryHref={SAMPLE_OUTPUT_URL}
        primaryLabel="Sample output"
        primaryNewTab
        secondaryHref={REPO_URL}
        secondaryLabel="View on GitHub"
        secondaryNewTab
        trustLine={HERO.trustLine}
      />

      <Body />
      <InstallBand />
    </main>
  );
}
