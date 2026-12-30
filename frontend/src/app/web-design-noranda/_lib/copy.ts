import {
  BUILT_SITE_LINK,
  costFaq,
  HOW_IT_WORKS_FAQ,
  OWNERSHIP_FAQ,
  supportFaq,
} from '@/app/website-development/_lib/packages';
import type { WebsitePageCopy } from '@/app/website-development/_lib/pageCopy';
import { TOPIC_SCENES } from '@/app/website-development/_lib/scenes';
import { SCOOTER_SHOP_GROWTH } from '@/lib/caseStudies';
import type { ServicePrices } from '@/lib/servicePricing';
import type { FaqItem } from '@/types/FaqItem';

/**
 * /web-design-noranda (owner, 2026-12-06): one of four suburb pages for the northern suburbs whose
 * searches had the fewest pages aimed at them. Read on 2026-12-06, the first page for "web design
 * noranda" held two pages written for Noranda, both from sites with a page for every suburb; the
 * rest were other agencies' pages, two of them written for other suburbs.
 *
 * It is written for Noranda, not copied with the name swapped; why is at the top of the Kingsley
 * page's copy. Its local facts were checked on 2026-12-06: the neighbouring suburbs, Noranda
 * Station (Ellenbrook line, opened 2024), Lightning Park and the Galleria in Morley against
 * Wikipedia, Hawaiian's Noranda against its owner's site, and Malaga's industrial area against the
 * City of Swan.
 *
 * Only facts we can stand behind: we are in Dianella, which borders Noranda to the west, and no
 * client of ours is in Noranda. The case study is the dealership's and says so.
 *
 * Its four sections follow the website page's topics, in their own words (owner, 2026-12-30).
 */
export const NORANDA_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Noranda:'],
    accentTitle: 'local websites at fixed prices',
    lead: "Custom web design for Noranda businesses, from the shops and clinics at Hawaiian's Noranda to the trades and services run from home. Three packages, with the fixed price of each on this page.",
    trustLine: 'Fixed prices · Yours to keep · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Noranda',
    title: 'Noranda website design packages',
    lead: 'Updating a site you already have? Look at a preview before you pay. After that it is half upfront for the full build and the balance before launch. Prices are fixed, with online shops and bookings as add-ons.',
  },
  nudge: 'Not sure which package is right for your business?',
  introduction: {
    eyebrow: 'Web design in Noranda',
    title: 'Why a Noranda business',
    accentTitle: 'needs its own website',
    body: 'Noranda sits beside two much bigger business centres: Morley, with the Galleria, and Malaga, with its industrial area. A Noranda business competes with theirs in every local search. A website that names Noranda, loads fast and makes it easy to ring you is how you get seen by the people who live around you.',
  },
  sections: [
    {
      id: 'seo',
      label: 'Local SEO Noranda',
      title: 'Named in Noranda searches:',
      accentTitle: 'a page for every service',
      description:
        'Google matches a search to the page that answers it. Someone looking for a physio in Noranda needs a page about physio that says Noranda, and a site with one page for everything rarely has it. So each service gets its own. Growth adds up to five suburb pages, for Morley, Dianella, Beechboro or wherever else your customers are.',
      picture: TOPIC_SCENES.seo,
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Fast on a phone:',
      accentTitle: 'wherever they are',
      description:
        "People look for a business in the gaps in their day: on the train from Noranda Station, in the car park at Hawaiian's, on the sideline at Lightning Park. With no plugins and no page builder to load, your pages open fast on mobile data, and your number is there when they do.",
      picture: TOPIC_SCENES.speed,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'Developed as a pair:',
      accentTitle: 'your website and your Google profile',
      description:
        'A Google Business Profile works best when it and the website say the same thing. So we take your services, hours and area from you once and build the site from them. On Growth we bring your profile into line and give you a review link and QR cards that take a customer straight to the review box.',
      picture: TOPIC_SCENES.development,
      link: {
        label: 'Your free Business Profile report',
        href: '/google-business-profile-optimisation',
      },
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Design that says local:',
      accentTitle: 'a clear choice beside Morley and Malaga',
      description:
        'When someone is weighing you up against a bigger name in Morley or Malaga, being close and easy to reach counts. Every page says you are in Noranda, calls your services what customers call them, and shows your reviews next to a way to ring or write to you.',
      picture: TOPIC_SCENES.design,
      link: BUILT_SITE_LINK,
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `The same groundwork for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `We rebuilt the website of Scooter Shop, a Perth scooter dealership, in custom code, with a page for each search and every old address redirected. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}. A Noranda site starts from the same groundwork.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
  },
  faq: {
    label: 'Noranda web design questions',
    title: 'Noranda web design: common questions.',
    items: norandaFaqs,
  },
  call: {
    title: 'Ready for a website of your own in Noranda?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function norandaFaqs(prices: ServicePrices): FaqItem[] {
  return [
    costFaq('Noranda'),
    {
      question: 'Are you a local web designer?',
      answer:
        'We are the next suburb over: our web design team is in Dianella, which borders Noranda to the west. We talk by phone, and you review the site on a private link before it goes live.',
    },
    {
      question: 'Can you get my business to the top of Google in Noranda?',
      answer:
        'Nobody can promise that, us included. What we can do is give Google clear pages to work with: one for each service, naming Noranda, with structured data stating what you do and where. On Complete, an SEO audit at three months shows which searches you appear in and fixes what is holding you back.',
      links: [{ phrase: 'SEO audit', href: '/seo' }],
    },
    {
      question: 'Most of my customers come from Morley and Malaga. Should the site aim there too?',
      answer: `Yes. Growth includes up to five suburb pages, so Noranda, Morley and Malaga can each have their own, with two to spare. If you want more later, they are ${prices.hourlyRate} an hour and quoted first.`,
    },
    {
      question: 'I already have a website. Can you rebuild it?',
      answer:
        'Yes, and what already works is kept. Your words and photos move across, every old address is redirected to the page that replaces it, and the titles that already rank stay as they are. If the site is on WordPress, our WordPress redesign page covers the move in detail.',
      links: [
        { phrase: 'every old address is redirected', href: '/website-migration-seo-perth' },
        { phrase: 'WordPress redesign page', href: '/wordpress-web-design-perth' },
      ],
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Do you build for businesses outside Noranda?',
      answer:
        'Yes. Morley, Malaga and Beechboro border Noranda, as does Dianella, where we are based. We also have pages for Mirrabooka, Inglewood, Kingsley and Subiaco, and the website development page is for anywhere else in Perth.',
      links: [
        { phrase: 'Mirrabooka', href: '/web-design-mirrabooka' },
        { phrase: 'Inglewood', href: '/web-design-inglewood' },
        { phrase: 'Kingsley', href: '/web-design-kingsley' },
        { phrase: 'Subiaco', href: '/web-design-subiaco' },
        { phrase: 'website development page', href: '/website-development' },
      ],
    },
  ];
}
