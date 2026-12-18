import Image from 'next/image';
import Link from 'next/link';

import { secondaryLinkClassName } from '@/components/marketing/Hero';
import { SectionHeader } from '@/components/SectionHeader';

import { GBP_COPY, GBP_SCENES, type GbpSceneName } from '../_lib/copy';

/**
 * An animated scene, served as it is (next/image leaves an .svg unoptimized) so its CSS animation
 * runs, square and uncropped, as the Claude developer page shows its scenes.
 */
export function ScenePicture({ name }: { name: GbpSceneName }) {
  const scene = GBP_SCENES[name];
  return (
    <Image
      src={scene.src}
      alt={scene.alt}
      width={scene.width}
      height={scene.height}
      unoptimized
      loading="lazy"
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
      </div>
    </section>
  );
}
