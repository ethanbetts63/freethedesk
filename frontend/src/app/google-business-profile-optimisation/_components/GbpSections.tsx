import Image from 'next/image';
import Link from 'next/link';

import { secondaryLinkClassName } from '@/components/marketing/Hero';
import { SectionHeader } from '@/components/SectionHeader';

import { GBP_COPY, GBP_SCENES, type GbpSceneName } from '../_lib/copy';

const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

/**
 * An animated scene, served as it is (next/image leaves an .svg unoptimized) so its CSS animation
 * runs, square and uncropped, as the Claude developer page shows its scenes. Eager in the hero only.
 */
export function ScenePicture({ name, eager = false }: { name: GbpSceneName; eager?: boolean }) {
  const scene = GBP_SCENES[name];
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

/**
 * The page's video, once there is one. With no `src` it renders nothing, so the slot can sit in
 * the page before the video exists.
 */
export function VideoSlot({ src, label }: { src: string; label: string }) {
  if (!src) return null;
  return (
    <section className="site-shell pb-section-half" aria-label={label}>
      <video
        src={src}
        controls
        playsInline
        preload="metadata"
        className="mx-auto block h-auto w-full max-w-[880px] rounded-xl border border-border-default bg-surface-page shadow-l"
      />
    </section>
  );
}

/** The four steps from sending a link to the walk-through, and the line on what is owed. */
export function HowItWorks({ eyebrow }: { eyebrow: string }) {
  const copy = GBP_COPY.howItWorks;
  return (
    <section
      className="bg-surface-page py-section-half"
      id={copy.id}
      aria-labelledby={`${copy.id}-title`}
    >
      <div className="site-shell">
        <SectionHeader
          eyebrow={eyebrow}
          title={copy.title}
          accentTitle={copy.accentTitle}
          titleId={`${copy.id}-title`}
          size="display-sm"
        />
        <ol className="m-0 mt-xl grid list-none gap-l p-0 sm:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map(([title, body], index) => (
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
          {copy.note}
        </p>
      </div>
    </section>
  );
}

/** The sources the report's fixes cite, published here with their links. */
export function SourcesList({ eyebrow }: { eyebrow: string }) {
  const copy = GBP_COPY.sources;
  return (
    <section
      className="site-shell py-section-half"
      id={copy.id}
      aria-labelledby={`${copy.id}-title`}
    >
      <div className="grid gap-xl lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-split">
        <div>
          <SectionHeader
            eyebrow={eyebrow}
            title={copy.title}
            accentTitle={copy.accentTitle}
            titleId={`${copy.id}-title`}
            size="display-sm"
          />
          <p className="m-0 mt-ml max-w-copy text-body leading-relaxed text-text-muted">
            {copy.note}
          </p>
        </div>
        <div className="grid gap-xl">
          {copy.groups.map((group) => (
            <div key={group.title}>
              <h3 className="m-0 text-label font-strong tracking-label-tight text-action-primary uppercase">
                {group.title}
              </h3>
              <ul className="m-0 mt-s list-none border-t border-border-default p-0">
                {group.items.map((item) => (
                  <li key={item.href} className="border-b border-border-default py-m">
                    <a
                      className="text-lead font-strong text-text-primary underline underline-offset-[3px] hover:opacity-70"
                      href={item.href}
                      {...outside}
                    >
                      {item.label} <span aria-hidden="true">↗</span>
                    </a>
                    <p className="mt-2xs mb-0 text-body leading-relaxed text-text-muted">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
