import { SCENES } from '@/app/b2c-seo-website-builder/_lib/copy';
import { SCOOTER_SHOP_GROWTH } from '@/lib/caseStudies';
import type { ServicePrices } from '@/lib/servicePricing';
import type { FaqItem } from '@/types/FaqItem';

import {
  BUILT_SITE_LINK,
  costFaq,
  HOW_IT_WORKS_FAQ,
  OWNERSHIP_FAQ,
  PAYMENT_ORDER,
  supportFaq,
} from './packages';
import type { WebsitePageCopy } from './pageCopy';

/**
 * The plugin README's animated scenes, in the square versions made for this page's half-width
 * column (owner, 2026-12-17): the wide ones read too small beside the words.
 */
function squareScene(scene: { src: string; alt: string }) {
  return {
    src: scene.src.replace(/\.svg$/, '-square.svg'),
    alt: scene.alt,
    width: 1080,
    height: 1080,
  };
}

/**
 * /website-development's words. It leaves WordPress to its variation (owner, 2026-11-21) and carries
 * the searches Search Console shows without it: website and web design, prices, custom web
 * development, website SEO, support and maintenance, and e-commerce.
 */
export const WEBSITE_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Custom website design Perth:'],
    accentTitle: 'fixed-price packages',
    lead: 'Custom web design and development for Perth businesses. Three packages, each at a fixed price.',
    trustLine: 'Fixed prices · The site is yours · Perth-based',
    video: {
      src: '/videos/freethedesk-ad.mp4',
      poster: '/images/website-development/ad-opening.png',
      posterAt: 1.5,
      alt: 'See your new website before you pay: a phone showing a rebuilt pool builder’s site, with a Free preview sticker.',
    },
  },
  packages: {
    keyword: 'Web design',
    title: 'Website design packages',
    lead: `Already have a website? ${PAYMENT_ORDER} Online shops and bookings are add-ons.`,
  },
  nudge: 'Not sure which package you need?',
  introduction: {
    eyebrow: 'How our website development works',
    title: 'What is in a',
    accentTitle: 'website package?',
    body: 'Your whole site, custom designed and developed, with a mobile-friendly page for each service. Growth and Complete add more pages for people to land on.',
  },
  sections: [
    {
      id: 'seo',
      label: 'Website SEO',
      title: 'SEO optimised web design:',
      accentTitle: 'built to rank on Google',
      description:
        'Every service gets its own page, titled the way people search for it. Structured data tells Google what you do and where, your pages link to each other, and many more SEO techniques are built into every package. Then the page people land on turns their click into a call.',
      picture: squareScene(SCENES.opener),
      link: BUILT_SITE_LINK,
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Built for website speed:',
      accentTitle: 'no plugins, no page builder',
      description:
        'Custom code loads only what each page needs, so pages open fast on a phone and our builds score 100 on Google PageSpeed Insights. Slow pages lose customers and rankings.',
      picture: {
        src: '/images/website-development/pagespeed-100-square.svg',
        alt: 'Animated scene: a Google PageSpeed Insights Performance score dials up to 100 on mobile, then Accessibility, Best Practices and SEO show 100 too.',
        width: 1080,
        height: 1080,
      },
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'Custom website development:',
      accentTitle: 'every part checked',
      description:
        'Your site is built step by step. Your photos are looked at one by one, your five-star reviews quoted word for word, every old page redirected, the pages written from your own words, the site tested on phones and desktops, and every claim checked against what you told us.',
      picture: squareScene(SCENES.team),
      link: BUILT_SITE_LINK,
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Sales-first web design:',
      accentTitle: 'backed by research',
      description:
        'Clear labels, a call button up top, real reviews, plain service names, your hours and area, and contact on every page. Each one is there because studies show it turns visitors into customers.',
      picture: squareScene(SCENES.evidence),
      link: BUILT_SITE_LINK,
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `Web design results for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `We rebuilt a Perth scooter dealership's site as one custom-coded site. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}.`,
    points: [
      'Old addresses redirected',
      'A page for each search',
      'Structured data',
      'Measured in Search Console',
    ],
  },
  faq: {
    label: 'Web design questions',
    title: 'Website design Perth: common questions.',
    items: (prices) => websiteFaqs(prices, 'Perth'),
  },
  call: {
    title: 'Ready for a website that brings in work?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

/**
 * /web-design-subiaco: the same page for businesses in Subiaco. Only facts we can stand behind:
 * we are in Dianella and work across Perth, not in Subiaco. It was the trial of one suburb page
 * (2026-10-07), and keeps the website page's words with its hero and questions changed. The four
 * northern-suburb pages that followed (owner, 2026-12-06) each have their own copy beside their
 * page, and link here from their questions and the footer's suburb column.
 */
export const SUBIACO_COPY: WebsitePageCopy = {
  ...WEBSITE_COPY,
  hero: {
    ...WEBSITE_COPY.hero,
    video: undefined,
    titleLines: ['Web design and development'],
    accentTitle: 'in Subiaco',
    lead: 'Custom web design and development for Subiaco businesses, from Rokeby Road shopfronts to the clinics and offices off Hay Street. Three packages, each at a fixed price.',
  },
  faq: {
    ...WEBSITE_COPY.faq,
    title: 'Web design in Subiaco: common questions.',
    items: (prices) =>
      websiteFaqs(prices, 'Subiaco', [
        {
          question: 'Do you work with businesses in Subiaco?',
          answer:
            'Yes. We are a Perth web design team based in Dianella, and we build for businesses across the metro area, Subiaco included.',
        },
        {
          question: 'Will my website show up when people search for businesses in Subiaco?',
          answer:
            'That is what the SEO foundations are for: pages that name the suburbs you serve, structured data with your address and service area, and a Google Business Profile that matches. After launch, our SEO audits show which local searches you appear in and what would move you up.',
          links: [{ phrase: 'SEO audits', href: '/seo' }],
        },
      ]),
  },
  call: { ...WEBSITE_COPY.call, title: 'Ready for a better Subiaco website?' },
};

/** A location page names its place in the cost question and adds its own questions straight after it. */
function websiteFaqs(prices: ServicePrices, place: string, local: FaqItem[] = []): FaqItem[] {
  return [
    costFaq(place),
    ...local,
    HOW_IT_WORKS_FAQ,
    {
      question: 'What does each website package include?',
      answer:
        'Basic is the whole site: home, a page for each service, about and contact, with an enquiry form on every page. Growth adds up to five suburb pages, three homepage variations, a page for each of your five best jobs and your Google Business Profile optimised. Complete adds five guides and an SEO audit at three months, with its fixes made.',
    },
    OWNERSHIP_FAQ,
    {
      question: 'What if I do not have a website yet?',
      answer:
        'The packages are the same. On the call we take your services, photos and details, and build from those.',
    },
    {
      question: 'Will I lose my Google rankings or my email in the switch?',
      answer:
        'No. Every old address is redirected to the page that replaces it, the titles and wording that already rank are kept, and your email is checked before and after the domain moves.',
    },
    supportFaq(prices),
    {
      question: 'Do you build e-commerce websites and booking systems?',
      answer:
        'Yes, as add-ons to any package, quoted on the call: e-commerce web development for an online shop, online booking, your other tools connected, or a Google Ads campaign pointed at your new pages.',
    },
    {
      question: 'Is the website custom built or a template?',
      answer: `Custom. Every site is designed and coded for the business, not assembled from a template or a page builder, which is why it loads fast and is yours to move. Larger custom web development, such as a web application, starts with paid discovery, ${prices.discoveryTotal}, which ends in a written scope.`,
    },
  ];
}
