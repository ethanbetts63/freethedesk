import { ScenePicture } from '@/app/claude-developer-australia/_components/ClaudeSections';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';

import { AUTOMATION_SCENES } from '../_lib/copy';

export function AutomationIdentify({ eyebrow }: { eyebrow: string }) {
  return (
    <SplitFeatureSection
      id="identify"
      eyebrow={eyebrow}
      title="Identify the busywork."
      accentTitle="Automate it."
      description="We look for repetitive, rules-based admin that costs time every week. The best first automation is easy to define and useful enough to measure."
      visual={<ScenePicture scene={AUTOMATION_SCENES.identify} />}
      visualShape="square"
      textSide="left"
      background="white"
      spacing="joined"
    />
  );
}
