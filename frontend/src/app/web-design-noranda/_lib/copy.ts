import {
  BUILT_SITE_LINK,
  costFaq,
  HOW_IT_WORKS_FAQ,
  OWNERSHIP_FAQ,
  supportFaq,
} from '@/app/website-development/_lib/packages';
import type { WebsitePageCopy } from '@/app/website-development/_lib/pageCopy';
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
 */
export const NORANDA_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Noranda:'],
    accentTitle: 'local websites at fixed prices',
    lead: "Custom web design for Noranda businesses, from the shops and clinics at Hawaiian's Noranda to the trades and services run from home. Three packages, each at a fixed price.",
    trustLine: 'Fixed prices · The site is yours · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Noranda',
    title: 'Noranda website design packages',
    lead: 'Fixed prices: half upfront, the rest before launch. Online shops and bookings are add-ons.',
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
      id: 'found',
      label: 'Local SEO Noranda',
      title: 'Named in Noranda searches:',
      accentTitle: 'a page for every service',
      description:
        'Google matches a search to the page that answers it. A search for a physio in Noranda goes to a page about physio that says Noranda, and a business with one page for everything rarely has that page. So every service gets its own, titled the way people search for it, with structured data that tells Google what you do and where. Growth adds up to five suburb pages, for Morley, Dianella, Beechboro or wherever else your customers are.',
      picture: '/images/guides/business-not-showing-up-on-google.webp',
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'phone',
      label: 'Mobile web design',
      title: 'Fast on a phone:',
      accentTitle: 'wherever they are',
      description:
        "People look for a business in the gaps in their day: on the train from Noranda Station, in the car park at Hawaiian's, on the sideline at Lightning Park. Custom code loads only what each page needs, so your pages open fast on mobile data, with your number and an enquiry form on every one.",
      picture: '/images/redesign/why-not-wordpress.webp',
      link: BUILT_SITE_LINK,
    },
    {
      id: 'reviews',
      label: 'Google Business Profile',
      title: 'On the map:',
      accentTitle: 'and well reviewed',
      description:
        'The map results come from your Google Business Profile, and a profile works best when it and the website say the same thing. On Growth we optimise the profile, make its details match the site, and give you a review link and QR cards that take a customer straight to the review box.',
      picture: '/images/pages/google-business-profile-optimisation.webp',
      link: {
        label: 'What profile optimisation covers',
        href: '/google-business-profile-optimisation',
      },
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
      question: 'Do you build websites for businesses in Noranda?',
      answer:
        'Yes. We are a web design team based in Dianella, which borders Noranda to the west, and we build for businesses across Perth. It starts with a phone call, and you review the site on a private link before it goes live.',
    },
    {
      question: 'Will my business show up when people search in Noranda?',
      answer:
        'It is built to. Each service gets its own page that names Noranda, with structured data stating what you do and where, and on Growth your Business Profile is optimised to match. Nobody can promise a position on Google, and we do not. On Complete, an SEO audit at three months shows which searches you appear in and fixes what is holding you back.',
      links: [{ phrase: 'SEO audit', href: '/seo' }],
    },
    {
      question: 'Most of my customers come from Morley and Malaga. Should the site aim there too?',
      answer: `Yes. Growth includes up to five suburb pages, so Noranda, Morley and Malaga can each have their own, with two to spare. More can be added after launch at ${prices.hourlyRate} an hour, quoted before we start.`,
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
      question: 'Do you work in the suburbs around Noranda?',
      answer:
        'Yes. Morley, Malaga and Beechboro border Noranda, as does Dianella, where we are based. There are pages like this one for Mirrabooka, Inglewood, Kingsley and Subiaco, and our website development page covers the rest of Perth.',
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
