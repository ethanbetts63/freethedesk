import Image from 'next/image';
import Link from 'next/link';

import { secondaryLinkClassName } from '@/components/marketing/Hero';
import { SectionHeader } from '@/components/SectionHeader';

import { CLAUDE_SCENES, CONNECTORS, DATA, EXAMPLE, HOW_IT_WORKS } from '../_lib/copy';

const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

type Scene = { src: string; alt: string; width: number; height: number };

/**
 * An animated scene, served as it is (next/image leaves an .svg unoptimized) so its CSS animation
 * runs, at its own shape rather than cropped, as the website page shows its square scenes. Eager in
 * the hero only.
 */
export function ScenePicture({ scene, eager = false }: { scene: Scene; eager?: boolean }) {
  return (
    <Image
      src={scene.src}
      alt={scene.alt}
      width={scene.width}
      height={scene.height}
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      sizes="(min-width: 1024px) 520px, 100vw"
      className="block h-auto w-full"
    />
  );
}

export function SectionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link className={secondaryLinkClassName} href={href}>
      {label} <span>→</span>
    </Link>
  );
}

export function ConnectorPanel() {
  return (
    <div className="rounded-md border border-border-default bg-surface-page p-l shadow-block-s sm:p-xl">
      <p className="m-0 text-label font-strong tracking-label-tight text-action-primary uppercase">
        Claude connectors that exist today
      </p>
      <ul className="m-0 mt-m flex list-none flex-wrap gap-xs p-0">
        {CONNECTORS.apps.map((app) => (
          <li
            key={app}
            className="rounded-md border border-border-default bg-surface-tint px-s py-2xs text-body-sm font-strong text-text-primary"
          >
            {app}
          </li>
        ))}
      </ul>
      <p className="m-0 mt-l text-label font-strong tracking-label-tight text-action-primary uppercase">
        Where there isn’t one
      </p>
      <p className="m-0 mt-s inline-block rounded-md border border-dashed border-action-primary px-s py-2xs text-body-sm font-strong text-text-primary">
        {CONNECTORS.custom}
      </p>
      <p className="m-0 mt-l text-body-sm leading-relaxed text-text-muted">
        Named by{' '}
        {CONNECTORS.sources.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? ' and ' : ''}
            <a className="underline underline-offset-2" href={source.href} {...outside}>
              {source.label}
            </a>
          </span>
        ))}
        , checked 17 December 2026.
      </p>
    </div>
  );
}

/** The owner's own plugin running: its wide terminal scene, full width under the words. */
export function PluginExample({ eyebrow }: { eyebrow: string }) {
  return (
    <section
      className="bg-surface-page py-section-half"
      id={EXAMPLE.id}
      aria-labelledby={`${EXAMPLE.id}-title`}
    >
      <div className="site-shell">
        <div className="grid gap-l lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-split">
          {/* SectionHeader is a fragment: the div keeps its eyebrow and heading in one cell. */}
          <div>
            <SectionHeader
              eyebrow={eyebrow}
              title={EXAMPLE.title}
              accentTitle={EXAMPLE.accentTitle}
              titleId={`${EXAMPLE.id}-title`}
              size="display-sm"
            />
          </div>
          <div>
            <p className="m-0 text-lead leading-[1.74] text-text-muted">{EXAMPLE.description}</p>
            <div className="mt-l">
              <SectionLink {...EXAMPLE.link} />
            </div>
          </div>
        </div>
        <div className="mt-xl">
          <ScenePicture scene={CLAUDE_SCENES.terminal} />
        </div>
      </div>
    </section>
  );
}

/** Australian rules, plainly and with their sources, laid out as the questions band is. */
export function DataRules({ eyebrow }: { eyebrow: string }) {
  return (
    <section
      className="site-shell py-section-half"
      id={DATA.id}
      aria-labelledby={`${DATA.id}-title`}
    >
      <div className="grid gap-xl lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-split">
        <div>
          <SectionHeader
            eyebrow={eyebrow}
            title={DATA.title}
            accentTitle={DATA.accentTitle}
            titleId={`${DATA.id}-title`}
            size="display-sm"
          />
          <p className="m-0 mt-ml max-w-copy text-body leading-relaxed text-text-muted">
            {DATA.note}
          </p>
        </div>
        <ul className="m-0 list-none border-t border-border-default p-0">
          {DATA.items.map((item) => (
            <li key={item.title} className="border-b border-border-default py-m">
              <h3 className="m-0 text-lead font-strong text-text-primary">{item.title}</h3>
              <p className="mt-2xs mb-0 text-body leading-relaxed text-text-muted">
                {item.body}{' '}
                {'source' in item ? (
                  <a
                    className="whitespace-nowrap text-action-primary underline underline-offset-2"
                    href={item.source.href}
                    {...outside}
                  >
                    {item.source.label} ↗
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The four steps from call to hand-over, and the price line: no figures until the owner sets them. */
export function HowItWorks({ eyebrow }: { eyebrow: string }) {
  return (
    <section
      className="bg-surface-page py-section-half"
      id={HOW_IT_WORKS.id}
      aria-labelledby={`${HOW_IT_WORKS.id}-title`}
    >
      <div className="site-shell">
        <SectionHeader
          eyebrow={eyebrow}
          title={HOW_IT_WORKS.title}
          accentTitle={HOW_IT_WORKS.accentTitle}
          titleId={`${HOW_IT_WORKS.id}-title`}
          size="display-sm"
        />
        <ol className="m-0 mt-xl grid list-none gap-l p-0 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.steps.map(([title, body], index) => (
            <li key={title} className="border-t border-border-default pt-l">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full bg-action-primary text-label font-black text-text-on-dark"
              >
                {index + 1}
              </span>
              <h3 className="m-0 mt-m text-title-sm leading-tight font-strong tracking-[-0.035em] text-text-primary">
                {title}
              </h3>
              <p className="mt-xs mb-0 text-body leading-relaxed text-text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-xl border-t border-border-default pt-l text-lead leading-relaxed text-text-secondary">
          {HOW_IT_WORKS.note}
        </p>
      </div>
    </section>
  );
}
