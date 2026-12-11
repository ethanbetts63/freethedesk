'use client';

import { useState } from 'react';

import { focusRingClassName } from '@/lib/controlState';
import { cn } from '@/lib/utils';

/**
 * The row and its button, per look, as complete strings. `page` is a dark strip; `light` is a white
 * field with a hairline, for the install band's second-choice commands on its tinted surface.
 */
const TONE = {
  page: {
    row: 'bg-surface-dark text-text-on-dark',
    button: 'border-border-on-dark text-text-on-dark hover:bg-surface-dark-soft',
    focus: '',
  },
  light: {
    row: 'border border-border-strong bg-surface-page text-text-primary',
    button: 'border-border-default text-text-primary hover:bg-surface-tint',
    /* The ring sits inside the button, so the field's border doesn't clip it. */
    focus: 'focus-visible:-outline-offset-2',
  },
} as const;

/**
 * A command to paste into Claude Code, set as a terminal line with a copy button beside it. The
 * command wraps at its spaces on a phone rather than scrolling, so all of it can be read before it
 * is copied. The affiliate portal's CopyValue is the same idea on a light panel.
 */
export function CopyCommand({
  command,
  tone = 'page',
}: {
  command: string;
  tone?: keyof typeof TONE;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused (permissions, an insecure origin): the command is
      // still on screen to select by hand.
    }
  };

  return (
    <div
      className={cn(
        'flex min-h-[var(--tap-min)] items-stretch overflow-hidden rounded-xs',
        TONE[tone].row,
      )}
    >
      <code className="min-w-0 flex-1 self-center px-m py-s text-body-sm leading-relaxed [overflow-wrap:anywhere]">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${command}`}
        className={cn(
          'flex-none cursor-pointer border-l bg-transparent px-m text-label font-strong tracking-label-tight uppercase transition-colors duration-200',
          TONE[tone].button,
          focusRingClassName,
          TONE[tone].focus,
        )}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  );
}
