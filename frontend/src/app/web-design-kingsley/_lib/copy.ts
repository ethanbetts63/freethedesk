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
 * /web-design-kingsley (owner, 2026-12-06): one of four suburb pages for the northern suburbs whose
 * searches had the fewest pages aimed at them. Read on 2026-12-06, the first page for "web design
 * kingsley" held one page written for Kingsley; the rest were directories, agencies' home pages
 * and another suburb's page.
 *
 * It is written for Kingsley, not copied with the name swapped. Of the newer sites on the 28 first
 * pages read that day, the one whose suburb pages shared the least wording appeared most often.
 * Its local facts were checked on 2026-12-06: the roads that bound the suburb, its neighbours and
 * Wangara's industrial area against Wikipedia, and Kingsley Village against two listings.
 *
 * Only facts we can stand behind: we are in Dianella, not Kingsley, and no client of ours is there.
 * The case study is the dealership's and says so, and the page gives no build time.
 *
 * Its four sections follow the website page's topics, in their own words (owner, 2026-12-30).
 */
export const KINGSLEY_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Kingsley:'],
    accentTitle: 'websites that win local work',
    lead: 'Custom web design for Kingsley businesses, from the shops at Kingsley Village to the trades and services run from home between the freeway and Wanneroo Road. There are three packages, and the price of each is fixed.',
    trustLine: 'Fixed prices · The site is yours · Based in Dianella',
  },
  packages: {
    keyword: 'Web design Kingsley',
    title: 'Kingsley website design packages',
    lead: 'If you have a website now, you see a preview of it updated before you pay. Then it is half upfront for the full build and half before launch. Prices are fixed, and bookings and online shops are add-ons.',
  },
  nudge: 'Not sure which package suits your business?',
  introduction: {
    eyebrow: 'Web design in Kingsley',
    title: 'What does a Kingsley',
    accentTitle: 'business need online?',
    body: "Kingsley is mostly homes, with its main shops at Kingsley Village and Wangara's industrial area just past its north-east corner. The people who live here search on their phones for a plumber, a physio or somewhere to eat nearby. Your website has to show up in those searches, open fast, and make ringing you the easiest thing on the page.",
  },
  sections: [
    {
      id: 'seo',
      label: 'Local SEO Kingsley',
      title: 'Found beyond Kingsley:',
      accentTitle: 'a page for each suburb you serve',
      description:
        'Your customers are in Woodvale, Greenwood, Padbury and Duncraig too, and many type their own suburb into Google. Each service gets its own page, and Growth adds up to five suburb pages for the places you most want work from. Structured data tells Google which suburbs you cover.',
      picture: TOPIC_SCENES.seo,
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Quick on a phone:',
      accentTitle: 'no waiting on a page builder',
      description:
        "Someone with a burst pipe will not wait long for a plumber's website. Yours is written in custom code, with no page builder or plugins for the phone to download first, so your name and number come up quickly.",
      picture: TOPIC_SCENES.speed,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'Built around how you work:',
      accentTitle: 'with or without a shopfront',
      description:
        'If you work from home or from a ute, the site names the suburbs you cover and leaves your street address off. On Growth we set your Google Business Profile up to match. Before launch, every service, suburb and phone number is checked against what you gave us.',
      picture: TOPIC_SCENES.development,
      link: {
        label: 'Your free Business Profile report',
        href: '/google-business-profile-optimisation',
      },
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Designed to get the call:',
      accentTitle: 'one tap to ring you',
      description:
        'A customer choosing between two local businesses wants to know what others say, what your work looks like and whether you come out to them. Each page shows them, laid out for a phone first, with a tap-to-call button and an enquiry form for anyone looking after hours.',
      picture: TOPIC_SCENES.design,
      link: BUILT_SITE_LINK,
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `What this build did for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `Scooter Shop is a Perth scooter dealership. We rebuilt its site the way a Kingsley site would be built: custom code, a page for each search and every old address redirected. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
    link: { phrase: 'every old address redirected', href: '/website-migration-seo-perth' },
  },
  faq: {
    label: 'Kingsley web design questions',
    title: 'Kingsley web design: common questions.',
    items: kingsleyFaqs,
  },
  call: {
    title: 'Ready for a website that wins work in Kingsley?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function kingsleyFaqs(prices: ServicePrices): FaqItem[] {
  return [
    costFaq('Kingsley'),
    {
      question: 'Do you build websites for businesses in Kingsley?',
      answer:
        'Yes. We are a Perth web design team based in Dianella, and we build for businesses across the northern suburbs, Kingsley included. It starts with a phone call, so you do not need to come to us.',
    },
    {
      question: 'Will my website show up when people search in Kingsley?',
      answer:
        'It is built to. Each service gets its own page that names Kingsley, and Growth adds a page for each of the suburbs around it that you choose, such as Woodvale, Greenwood and Padbury. Structured data and a matching Business Profile tell Google the same thing. Nobody can promise a position on Google, and we do not, but Search Console is set up at launch so you can see which searches you appear in.',
    },
    {
      question: 'I run my business from home in Kingsley. Do I have to show my address?',
      answer:
        'No. Google lets a business that travels to its customers hide its street address on its Business Profile and list the suburbs it serves instead. The website can name Kingsley and those suburbs without giving your home address. Setting the profile up this way is part of Growth, along with a review link and QR cards, and our free Business Profile report says what to change on a profile you already have.',
      links: [
        { phrase: 'free Business Profile report', href: '/google-business-profile-optimisation' },
      ],
    },
    {
      question: 'Which suburbs can my suburb pages cover?',
      answer: `Any five you choose on Growth. For a Kingsley business that might be Kingsley, Woodvale, Greenwood, Padbury and Duncraig, or Joondalup and Wangara if that is where the work is. More can be added after launch at ${prices.hourlyRate} an hour, quoted before we start.`,
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Do you build websites outside Kingsley?',
      answer:
        'Yes, across Perth. Our website development page has the packages for any Perth business, and there are pages like this one for Mirrabooka, Noranda, Inglewood and Subiaco.',
      links: [
        { phrase: 'website development page', href: '/website-development' },
        { phrase: 'Mirrabooka', href: '/web-design-mirrabooka' },
        { phrase: 'Noranda', href: '/web-design-noranda' },
        { phrase: 'Inglewood', href: '/web-design-inglewood' },
        { phrase: 'Subiaco', href: '/web-design-subiaco' },
      ],
    },
  ];
}
