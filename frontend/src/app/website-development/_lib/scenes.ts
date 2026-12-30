import { SCENES } from '@/app/b2c-seo-website-builder/_lib/copy';

/**
 * The plugin README's animated scenes, in the square versions made for a half-width column
 * (owner, 2026-12-17): the wide ones read too small beside the words.
 */
function squareScene(scene: { src: string; alt: string }) {
  return {
    src: scene.src.replace(/\.svg$/, '-square.svg'),
    alt: scene.alt,
    width: 1080,
    height: 1080,
  };
}

/** The scene for each of the four topics, on the website page and every suburb page (owner, 2026-12-30). */
export const TOPIC_SCENES = {
  seo: squareScene(SCENES.opener),
  speed: {
    src: '/images/website-development/pagespeed-100-square.svg',
    alt: 'Animated scene: a Google PageSpeed Insights Performance score dials up to 100 on mobile, then Accessibility, Best Practices and SEO show 100 too.',
    width: 1080,
    height: 1080,
  },
  development: squareScene(SCENES.team),
  design: squareScene(SCENES.evidence),
} as const;
