import { ScenePicture } from '@/app/claude-developer-australia/_components/ClaudeSections';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';

import { AUTOMATION_SCENES } from '../_lib/copy';

export function AutomationBudgetSplit({ eyebrow }: { eyebrow: string }) {
  return (
    <SplitFeatureSection
      id="budget"
      eyebrow={eyebrow}
      title="Bring us the budget."
      accentTitle="We'll bring you the plan."
      description="You give us the constraint. We compare the opportunities we identified and recommend the most valuable automation we can complete within it."
      visual={<ScenePicture scene={AUTOMATION_SCENES.budget} />}
      visualShape="square"
      textSide="right"
      background="white"
      spacing="joined"
    />
  );
}
