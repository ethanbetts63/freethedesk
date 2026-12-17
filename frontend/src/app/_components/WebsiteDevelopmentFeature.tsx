import Image from 'next/image';

import { SCENES } from '@/app/b2c-seo-website-builder/_lib/copy';
import { CtaButton } from '@/components/CtaButton';
import { SplitFeatureSection } from '@/components/SplitFeatureSection';

const bullets = [
  'Conversion-first customer journeys',
  'Useful tools for customers and staff',
  'Integrations that remove repeated admin',
] as const;

export function WebsiteDevelopmentFeature() {
  return (
    <SplitFeatureSection
      id="websites"
      eyebrow="Web design & development Perth"
      title="Custom websites"
      accentTitle="for Perth businesses"
      description="Custom websites that convert users and automate the repetitive work behind your business."
      bullets={bullets}
      action={
        <CtaButton href="/website-development" size="compact">
          Explore website development
        </CtaButton>
      }
      /* The website page's first section's scene, square (owner, 2026-12-17): served as it is
         (next/image leaves an .svg unoptimized), so its CSS animation runs. */
      visual={
        <Image
          src={SCENES.opener.src.replace(/\.svg$/, '-square.svg')}
          alt={SCENES.opener.alt}
          width={1080}
          height={1080}
          unoptimized
          loading="lazy"
          sizes="(min-width: 1024px) 520px, 100vw"
          className="block h-auto w-full"
        />
      }
      visualShape="square"
      textSide="left"
      spacing="joined"
    />
  );
}
