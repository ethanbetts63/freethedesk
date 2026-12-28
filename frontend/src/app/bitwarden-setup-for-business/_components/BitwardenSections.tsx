import { SectionHeader } from '@/components/SectionHeader';

import { HOW_IT_WORKS } from '../_lib/copy';

/** The four steps from call to a working team, laid out as /claude-developer-australia's are. */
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
      </div>
    </section>
  );
}
