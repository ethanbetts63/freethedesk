import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { CtaButton } from '@/components/CtaButton';
import Eyebrow from '@/components/common/eyebrow';
import { FaqSection } from '@/components/marketing/FaqSection';
import { Hero, secondaryLinkClassName } from '@/components/marketing/Hero';
import { PageSchema } from '@/components/PageSchema';
import { SectionHeader } from '@/components/SectionHeader';
import StructuredDataScript from '@/components/seo/StructuredDataScript';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';
import { TrafficLights } from '@/components/visuals/chrome';
import { SiteShot } from '@/components/visuals/SiteShot';
import { focusRingClassName } from '@/lib/controlState';
import { metadataFor, STATIC_PAGES } from '@/lib/pages';
import { buildSoftwareApplicationSchema } from '@/lib/seo';
import { cn } from '@/lib/utils';

import { CopyCommand } from './_components/CopyCommand';
import {
  CATALOGUE_URL,
  DEMO_URL,
  EVIDENCE,
  EXAMPLE,
  EXAMPLES,
  FAQS,
  FLOWS,
  FREE,
  FUNDAMENTALS,
  HERO,
  INSTALL,
  INSTALL_COMMAND,
  INSTALL_STEPS,
  INTRO,
  ISSUES_URL,
  LICENCE_URL,
  PANEL,
  PRIVACY,
  REPO_URL,
  REQUIREMENTS,
  STARTS,
  SUPPORT,
  TWO_THINGS,
  WHAT_YOU_GET,
} from './_lib/copy';

const PATH = '/b2c-seo-website-builder';

export const metadata: Metadata = metadataFor(PATH);

/*
 * Laid out as a service page in the plugin's own pattern (owner, 2026-12-10), the plugin being the
 * service: the hero; the body beside a sticky panel with the install, as a service page's words sit
 * beside its call panel; the example as its split block; the two ways in as its steps; the
 * questions; then the install as the closing band, where a service page has its enquiry form. The
 * headings carry the owner's philosophy (see `_lib/copy.ts`). No related cards: every set of them
 * here opens on the pages that sell a website, and this page sells nothing.
 */

/** An outside link: a new tab, since the reader comes back here. */
const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** The underlined text link on a dark surface: the hero's secondary link, in the dark band's colours. */
const onDarkLinkClassName =
  'inline-flex min-h-[var(--tap-min)] items-center gap-s border-b border-text-on-dark py-2xs text-body font-heavy text-text-on-dark sm:min-h-0';

/** A tick list's item: the tick in the action colour, hung outside the words. */
const tickClassName =
  "relative pl-l before:absolute before:left-0 before:font-strong before:content-['✓']";

/** One of the body's sections: its heading as an h2, ruled off under it, then its words. */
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

/** A paragraph of the body. */
function BodyText({ children }: { children: ReactNode }) {
  return <p className="m-0 text-body leading-[1.75] text-text-secondary">{children}</p>;
}

/**
 * The panel beside the body, as a service page's call panel: three reassurances, the install and
 * the code. It sticks below the header from a laptop up, which `main`'s clip must let it do (see
 * the page's `main`); on a phone it follows the body.
 */
function InstallPanel() {
  return (
    <div className="rounded-md bg-surface-dark p-l text-text-on-dark shadow-block-s">
      <p className="m-0 text-lead font-strong text-text-on-dark">{PANEL.title}</p>
      <ul className="m-0 mt-s flex list-none flex-col gap-2xs p-0">
        {PANEL.points.map((point) => (
          <li
            key={point}
            className={cn(
              tickClassName,
              'text-body leading-relaxed text-text-on-dark-muted before:text-accent-on-dark',
            )}
          >
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-l">
        <CopyCommand command={INSTALL_COMMAND} tone="onDark" />
      </div>
      <div className="mt-m">
        <a className={onDarkLinkClassName} href={REPO_URL} {...outside}>
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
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

/** The body: the service page's words beside the install panel. */
function Body() {
  return (
    <section className="py-section" aria-label="About the plugin">
      <div className="site-shell grid items-start gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)] lg:gap-split">
        <div className="max-w-measure-wide min-w-0">
          <LeadExample />

          <p className="m-0 mt-2xl text-lead leading-[1.7] text-text-secondary">{INTRO}</p>

          <BodySection id={EVIDENCE.id} title={EVIDENCE.title}>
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

          <BodySection id={TWO_THINGS.id} title={TWO_THINGS.title}>
            <BodyText>{TWO_THINGS.lead}</BodyText>
            <div className="grid grid-cols-1 gap-m sm:grid-cols-2">
              {TWO_THINGS.items.map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-md border-t-2 border-action-primary bg-surface-tint p-l"
                >
                  <h3 className="m-0 text-lead font-strong text-text-primary">{title}</h3>
                  <p className="mt-xs mb-0 text-body leading-relaxed text-text-secondary">{text}</p>
                </div>
              ))}
            </div>
          </BodySection>

          <BodySection id={FUNDAMENTALS.id} title={FUNDAMENTALS.title}>
            {FUNDAMENTALS.paragraphs.map((paragraph) => (
              <BodyText key={paragraph}>{paragraph}</BodyText>
            ))}
          </BodySection>

          <BodySection id={WHAT_YOU_GET.id} title={WHAT_YOU_GET.title}>
            <ul className="m-0 flex list-none flex-col gap-xs p-0">
              {WHAT_YOU_GET.items.map((item) => (
                <li
                  key={item}
                  className={cn(
                    tickClassName,
                    'text-body leading-[1.75] text-text-secondary before:text-action-primary',
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          </BodySection>

          <BodySection id={FREE.id} title={FREE.title}>
            {FREE.paragraphs.map((paragraph) => (
              <BodyText key={paragraph}>{paragraph}</BodyText>
            ))}
            <BodyText>
              <strong className="font-strong text-text-primary">You need</strong> {REQUIREMENTS}.
            </BodyText>
            <details className="group border-y border-border-default">
              {/* Both marker rules: the WebKit one covers Safari. */}
              <summary
                className={cn(
                  'flex cursor-pointer list-none items-center justify-between gap-m py-m marker:hidden [&::-webkit-details-marker]:hidden',
                  focusRingClassName,
                )}
              >
                <span className="text-body font-strong text-text-primary">{FREE.more}</span>
                <span
                  aria-hidden="true"
                  className="h-0 w-0 flex-none border-x-[6px] border-t-[7px] border-x-transparent border-t-action-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <dl className="m-0 pb-m">
                {PRIVACY.fetches.map(([term, detail]) => (
                  <div key={term} className="border-t border-border-default py-s">
                    <dt className="text-body font-strong text-text-primary">{term}</dt>
                    <dd className="m-0 mt-2xs text-body leading-relaxed text-text-muted">
                      {detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="m-0 mb-m text-body leading-relaxed text-text-muted">{PRIVACY.claude}</p>
            </details>
          </BodySection>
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

/** One side of an example: its label, the home page as the reports show a site, and its link. */
function ExampleSide({
  label,
  side,
}: {
  label: string;
  side: (typeof EXAMPLES.items)[number]['shots']['before' | 'after'];
}) {
  return (
    <div className="min-w-0">
      <Eyebrow size="sm" tone="muted">
        {label}
      </Eyebrow>
      {/* Room under the window for the phone's overhang, as the case studies leave it. */}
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

type ExampleItem = (typeof EXAMPLES.items)[number];

/** An example's before and after side by side, as the companion report's cover sets them. */
function ExamplePair({ item, className }: { item: ExampleItem; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-xl md:grid-cols-2', className)}>
      <ExampleSide label="Before" side={item.shots.before} />
      <ExampleSide label="After" side={item.shots.after} />
    </div>
  );
}

/** The example that opens the body (owner, 2026-12-11): Kentia Pools alone, then the way to the rest. */
const LEAD_EXAMPLE = EXAMPLES.items.find((item) => item.name === 'Kentia Pools') ?? EXAMPLES.items[0];

function LeadExample() {
  return (
    <div>
      <div role="group" aria-label={`${LEAD_EXAMPLE.name}, before and after`}>
        <ExamplePair item={LEAD_EXAMPLE} />
      </div>
      <div className="mt-l">
        <a className={secondaryLinkClassName} href={`#${EXAMPLES.id}`}>
          See more before &amp; afters <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  );
}

/**
 * The examples, after the body, where the body's first example links: three made-up businesses,
 * each its before and after side by side. No heading on show; the hidden one names the section.
 */
function Examples() {
  return (
    <section
      id={EXAMPLES.id}
      className="bg-surface-page py-section"
      aria-labelledby={`${EXAMPLES.id}-title`}
    >
      <div className="site-shell">
        <h2 id={`${EXAMPLES.id}-title`} className="sr-only">
          Before and after examples
        </h2>
        <div className="flex flex-col gap-3xl">
          {EXAMPLES.items.map((item) => (
            <article key={item.name} aria-label={item.name}>
              <h3 className="m-0 text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary">
                {item.name}
              </h3>
              <div className="mt-s grid max-w-[1100px] grid-cols-1 gap-xs text-body leading-relaxed text-text-secondary md:grid-cols-2 md:gap-xl">
                <p className="m-0">
                  <strong className="font-strong text-text-primary">Before:</strong> {item.before}
                </p>
                <p className="m-0">
                  <strong className="font-strong text-text-primary">After:</strong> {item.after}
                </p>
              </div>
              <ExamplePair item={item} className="mt-l" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The example, as a service page's split block: the words beside the picture, and the live demo once it is up. */
function Example() {
  return (
    <SplitFeatureSection
      id="example"
      eyebrow="Example"
      title={EXAMPLE.title}
      accentTitle={EXAMPLE.accentTitle}
      description={
        <div className="flex flex-col gap-m">
          {EXAMPLE.paragraphs.map((paragraph) => (
            <p key={paragraph} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>
      }
      textSide="right"
      background="tint"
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
        <div className="flex flex-col items-start gap-l">
          {DEMO_URL ? (
            <div className="flex flex-col items-start gap-xs">
              <CtaButton href={DEMO_URL} {...outside}>
                {EXAMPLE.demo.label}
              </CtaButton>
              <p className="m-0 text-body-sm text-text-muted">{EXAMPLE.demo.note}</p>
            </div>
          ) : null}
          <a
            className={secondaryLinkClassName}
            href={`${REPO_URL}/tree/main/template`}
            {...outside}
          >
            See the template <span aria-hidden="true">↗</span>
          </a>
        </div>
      }
    />
  );
}

/** The two ways in, as a service page's steps block: a card each, its steps numbered, its command under them. */
function Flows() {
  return (
    <section id="how-it-works" className="py-section" aria-labelledby="how-it-works-title">
      <div className="site-shell">
        <div className="max-w-[860px]">
          <SectionHeader
            eyebrow="How it works"
            title={FLOWS.title}
            accentTitle={FLOWS.accentTitle}
            size="display-md"
            titleId="how-it-works-title"
          />
          <p className="mt-l mb-0 max-w-[720px] text-lead leading-[1.75] text-text-muted">
            {FLOWS.lead}
          </p>
        </div>
        <div className="mt-2xl grid grid-cols-1 gap-m md:grid-cols-2">
          {FLOWS.ways.map((way) => (
            <div
              key={way.name}
              className="flex flex-col rounded-md border border-border-default bg-surface-page p-l shadow-xs sm:p-xl"
            >
              <h3 className="m-0 text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary">
                {way.name}
              </h3>
              <ol className="m-0 mt-l flex list-none flex-col gap-m p-0">
                {way.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-s">
                    <span
                      aria-hidden="true"
                      className="flex size-8 flex-none items-center justify-center rounded-circle bg-action-primary text-label font-black text-text-on-dark"
                    >
                      {index + 1}
                    </span>
                    <span className="pt-3xs text-body leading-relaxed text-text-secondary">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto pt-l">
                <CopyCommand command={way.command} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-l mb-0 max-w-[860px] border-l-2 border-action-primary pl-m text-body leading-relaxed text-text-muted">
          <strong className="font-strong text-text-primary">Tokens, estimated.</strong>{' '}
          {FLOWS.estimate}
        </p>
      </div>
    </section>
  );
}

/**
 * The closing band, where a service page has its enquiry form: the heading and the ways to reach
 * us on the dark side, the install and the commands on the light card beside it.
 */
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
              <ul className="m-0 mt-m flex list-none flex-col gap-m p-0">
                {STARTS.map((start) => (
                  <li key={start.name}>
                    <h3 className="m-0 mb-xs text-body font-strong text-text-primary">
                      {start.name}
                    </h3>
                    <CopyCommand command={start.command} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The open-source Claude Code plugin, `b2c-seo-website-builder`. Free, so nothing here is for sale:
 * no prices, no call-back form and no rating badge. The facts are the plugin's own; see the
 * header of `_lib/copy.ts`.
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
        primaryHref="https://previews.freethedesk.com.au/kentia-pools/"
        primaryLabel="Sample output"
        primaryNewTab
        secondaryHref={REPO_URL}
        secondaryLabel="View on GitHub"
        secondaryNewTab
        trustLine={HERO.trustLine}
      />

      <Body />
      <Examples />
      <Example />
      <Flows />

      <FaqSection
        emitSchema
        id="questions"
        eyebrow="Common questions"
        title="Redesign plugin questions."
        items={FAQS}
      />

      <InstallBand />
    </main>
  );
}
