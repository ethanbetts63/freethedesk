import Link from 'next/link';
import type { ReactNode } from 'react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ScrollCtaButton } from '@/components/common/ScrollCtaButton';
import { CtaButton } from '@/components/CtaButton';
import { GoogleRatingBadge } from '@/components/marketing/GoogleRatingBadge';
import { NetworkField } from '@/components/visuals/NetworkField';
import type { PagePath } from '@/lib/pages';
import { heroGridClassName } from '@/lib/gridSurface';
import { cn } from '@/lib/utils';

/** The hero's second call to action: an underlined text link. Sections lower down reuse it. */
export const secondaryLinkClassName =
  'inline-flex min-h-[var(--tap-min)] items-center justify-between gap-s border-b border-text-primary py-2xs text-body font-heavy sm:min-h-0';

type HeroProps = {
  /** Set to float the breadcrumb trail over the top-right of the hero. */
  path?: PagePath;
  /**
   * The page's h1, in the words people search for: the plain lines, then the accent line in blue.
   * Read together they are the whole heading, so no slogan sits in its place. The accent is a node
   * only where part of it is set differently: the small "®" on the Bitwarden page.
   */
  titleLines: readonly string[];
  accentTitle: ReactNode;
  lead: string;
  primaryHref: string;
  primaryLabel: string;
  /** Open the primary link in a new tab, as `secondaryNewTab` does for the secondary one. */
  primaryNewTab?: boolean;
  secondaryHref: string;
  secondaryLabel: string;
  /** Open the secondary link in a new tab: for a page the reader looks at and comes back from. */
  secondaryNewTab?: boolean;
  trustLine?: string;
  /** A marker after the hero for the page's floating button to watch (`showAfterId`). */
  endId?: string;
  /**
   * The clients' Google rating over the heading. Off only where the page is not about our work
   * for clients: the plugin page, which sells nothing (owner, 2026-12-09).
   */
  showRating?: boolean;
  /** Set between the lead and the buttons: the plugin page's install command. */
  beforeActions?: ReactNode;
  /**
   * Beside the words from lg up, under them below it: the website page's video (owner,
   * 2026-12-17). The network field then stops following the pointer, so it only drifts.
   */
  visual?: ReactNode;
};

export function Hero({
  path,
  titleLines,
  accentTitle,
  lead,
  primaryHref,
  primaryLabel,
  primaryNewTab = false,
  secondaryHref,
  secondaryLabel,
  secondaryNewTab = false,
  trustLine = 'Perth-based · clients across Australia',
  endId,
  showRating = true,
  beforeActions,
  visual,
}: HeroProps) {
  return (
    <>
      {/* Full-screen from sm up. On a phone it hugs its content, so the next
       section (the homepage's price tiles) starts in the first screen. The rule
       along the foot, in the accent word's blue, is where the hero ends. */}
      <section className="relative isolate flex items-center overflow-hidden border-b-2 border-action-primary bg-surface-page sm:min-h-[calc(100svh-68px)] lg:min-h-[calc(100vh-78px)]">
        <div className="absolute inset-0 z-[-1] pointer-events-none [background:radial-gradient(circle_at_34%_48%,color-mix(in_srgb,var(--surface-page)_98%,transparent)_0_18%,color-mix(in_srgb,var(--surface-page)_78%,transparent)_36%,transparent_62%)]" />
        {/* Eager, unlike the footer backdrop: this one is above the fold, and
          deferring it only saves a phone 1.9kB gzipped while costing every
          desktop visitor a visible pop-in - the chunk cannot start downloading
          until hydration finishes. */}
        <div className="absolute inset-0 z-[-2] hidden [&>canvas]:h-full [&>canvas]:w-full lg:block">
          <NetworkField interactive={!visual} />
        </div>
        <div
          className={cn(
            heroGridClassName,
            'z-[-1] [mask-image:radial-gradient(circle_at_65%_50%,var(--text-primary),transparent_72%)]',
          )}
        />
        {path && <Breadcrumbs path={path} variant="overlay" />}
        {/* Clicks pass through to the network field except on the controls. In-page
          CTAs render as buttons (ScrollCtaButton), so buttons need it as much as links. */}
        <div
          className={cn(
            'site-shell pointer-events-none py-3xl [&_a]:pointer-events-auto [&_button]:pointer-events-auto',
            visual && 'grid items-center gap-2xl lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]',
          )}
        >
          <div>
            {showRating && <GoogleRatingBadge className="mb-xl" />}
            <h1 className="m-0 max-w-[1000px] text-balance text-hero leading-[0.87] font-heavy tracking-[-0.085em] text-text-primary [overflow-wrap:break-word] sm:[overflow-wrap:normal] lg:leading-[0.83]">
              {titleLines.map((line, index) => (
                /* The trailing space collapses to nothing on screen, but it keeps
                 the lines separate words for anything that flattens the heading
                 inline - without it extractors read "Digitalautomationsolutions". */
                <span key={index}>
                  {line} <br />
                </span>
              ))}
              {/* Its own, looser leading: wrapped onto two lines at the heading's 0.83 the lines
                  overlapped (owner, 2026-11-26). The gap above it is the padding, not the leading. */}
              <em className="inline-block pt-s leading-[0.95] not-italic text-[var(--action-primary)]">
                {accentTitle}
              </em>
            </h1>
            <p className="mt-xl mb-xl max-w-[420px] text-lead leading-relaxed text-text-muted lg:max-w-[570px]">
              {lead}
            </p>
            {beforeActions ? <div className="mb-xl max-w-[760px]">{beforeActions}</div> : null}
            <div className="flex flex-wrap items-center gap-m [&>*]:w-full sm:gap-xl sm:[&>*]:w-auto">
              {/* Hero is at the top, so in-page links scroll down. */}
              <CtaButton
                className="transition-[background,transform] duration-200 hover:-translate-y-0.5"
                href={primaryHref}
                direction={primaryHref.startsWith('#') ? 'down' : 'page'}
                target={primaryNewTab ? '_blank' : undefined}
                rel={primaryNewTab ? 'noopener noreferrer' : undefined}
                size="large"
              >
                {primaryLabel}
              </CtaButton>
              {/* Same rule as CtaButton: a bare "#fragment" scrolls without touching the
                URL, because a hash link only works on the first click. */}
              {secondaryHref.startsWith('#') ? (
                <ScrollCtaButton
                  targetId={secondaryHref.slice(1)}
                  classes={cn(secondaryLinkClassName, 'cursor-pointer bg-transparent')}
                >
                  {secondaryLabel} <span>↓</span>
                </ScrollCtaButton>
              ) : (
                <Link
                  className={secondaryLinkClassName}
                  href={secondaryHref}
                  target={secondaryNewTab ? '_blank' : undefined}
                  rel={secondaryNewTab ? 'noopener noreferrer' : undefined}
                >
                  {secondaryLabel} <span>↗</span>
                </Link>
              )}
            </div>
            {trustLine ? (
              <p className="m-0 mt-xl text-label font-strong tracking-label-tight text-text-muted uppercase">
                {trustLine}
              </p>
            ) : null}
          </div>
          {visual ? <div className="mx-auto w-full max-w-[560px]">{visual}</div> : null}
        </div>
      </section>
      {endId && <span id={endId} aria-hidden="true" className="block" />}
    </>
  );
}
