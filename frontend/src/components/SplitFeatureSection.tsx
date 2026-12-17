import type { ReactNode } from 'react';
import { cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

import { SectionHeader } from './SectionHeader';

const sectionVariants = cva('text-text-secondary', {
  variants: {
    background: {
      white: 'bg-surface-page',
      tint: 'bg-surface-tint',
      transparent: 'bg-transparent',
    },
  },
  defaultVariants: { background: 'transparent' },
});

const layoutVariants = cva(['group site-shell grid grid-cols-1 items-center'], {
  variants: {
    spacing: {
      standard: 'py-section',
      compact: 'pt-2xl pb-xl lg:pt-3xl',
      joined: 'py-section-half',
    },
    visualShape: {
      wide: [
        'gap-split lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]',
        // The grid's own attribute, not an ancestor's: a group variant here never matched.
        'lg:data-[text-side=right]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]',
      ],
      /* A square visual takes only its own width, so the words get the rest and a smaller gap
       (owner, 2026-12-17: the website page's square scenes left the words squeezed). */
      square: [
        'gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]',
        'lg:data-[text-side=right]:grid-cols-[minmax(0,520px)_minmax(0,1fr)]',
      ],
    },
  },
  defaultVariants: { spacing: 'standard', visualShape: 'wide' },
});

type SplitFeatureSectionProps = {
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: ReactNode;
  visual: ReactNode;
  id?: string;
  textSide?: 'left' | 'right';
  titleBreak?: 'always' | 'desktop' | 'none';
  background?: 'white' | 'tint' | 'transparent';
  spacing?: 'standard' | 'compact' | 'joined';
  /** `square` for a square visual: see `layoutVariants`. */
  visualShape?: 'wide' | 'square';
  bullets?: readonly string[];
  action?: ReactNode;
  className?: string;
};

export function SplitFeatureSection({
  eyebrow,
  title,
  accentTitle,
  description,
  visual,
  id,
  textSide = 'left',
  titleBreak = 'always',
  background = 'transparent',
  spacing = 'standard',
  visualShape = 'wide',
  bullets,
  action,
  className,
}: SplitFeatureSectionProps) {
  return (
    <section className={cn(sectionVariants({ background }), className)} id={id}>
      <div className={layoutVariants({ spacing, visualShape })} data-text-side={textSide}>
        <div className="min-w-0 lg:group-data-[text-side=right]:col-start-2 lg:group-data-[text-side=right]:row-start-1">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            accentTitle={accentTitle}
            size="display-sm"
            titleBreak={titleBreak}
          />
          <div
            className={cn(
              'mt-ml text-lead leading-[1.74] text-text-muted [&>:first-child]:mt-0 [&>:last-child]:mb-0',
              visualShape === 'square' ? 'max-w-[560px]' : 'max-w-[440px]',
            )}
          >
            {description}
          </div>
          {bullets?.length ? (
            <ul className="m-0 mt-m list-none p-0">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="relative my-s pl-ml text-body-sm font-strong before:absolute before:left-0 before:text-action-primary before:content-['↳']"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
          {action ? <div className="mt-l">{action}</div> : null}
        </div>
        <div className="min-w-0 lg:group-data-[text-side=right]:col-start-1 lg:group-data-[text-side=right]:row-start-1">
          {visual}
        </div>
      </div>
    </section>
  );
}
