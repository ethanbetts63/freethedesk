'use client';

import { useState } from 'react';

import { focusRingClassName } from '@/lib/controlState';
import { cn } from '@/lib/utils';

/** On the page it is a dark strip; on a dark panel it takes a border so its edge still shows. */
const TONE = {
  page: '',
  onDark: 'border border-border-on-dark-strong',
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
        'flex min-h-[var(--tap-min)] items-stretch overflow-hidden rounded-xs bg-surface-dark text-text-on-dark',
        TONE[tone],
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
          'flex-none cursor-pointer border-l border-border-on-dark bg-transparent px-m text-label font-strong tracking-label-tight text-text-on-dark uppercase transition-colors duration-200 hover:bg-surface-dark-soft',
          focusRingClassName,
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
