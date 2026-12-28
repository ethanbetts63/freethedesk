import type { ReactNode } from 'react';

import { SplitFeatureSection } from '@/components/SplitFeatureSection';

import { AdminAutomationVisual } from './AdminAutomationVisual';

const defaultDescription =
  'Automation means your website handles the repetitive work around each customer—capturing details, moving them between systems, sending follow-ups and keeping the next step moving without someone doing it by hand.';

export function AdminAutomationSection({
  eyebrow,
  id,
  spacing = 'standard',
  description = defaultDescription,
  jobs,
  panelEyebrow,
  panelTitle,
  squareVisual,
}: {
  eyebrow: string;
  id?: string;
  spacing?: 'standard' | 'joined';
  description?: ReactNode;
  jobs?: readonly string[];
  panelEyebrow?: string;
  panelTitle?: string;
  /** A square picture in place of the checklist panel: the automation page's animated scene. */
  squareVisual?: ReactNode;
}) {
  return (
    <SplitFeatureSection
      id={id}
      eyebrow={eyebrow}
      title="Admin automation"
      accentTitle="built into your website"
      description={description}
      visual={
        squareVisual ?? (
          <AdminAutomationVisual jobs={jobs} eyebrow={panelEyebrow} title={panelTitle} />
        )
      }
      visualShape={squareVisual ? 'square' : 'wide'}
      textSide="left"
      spacing={spacing}
    />
  );
}
