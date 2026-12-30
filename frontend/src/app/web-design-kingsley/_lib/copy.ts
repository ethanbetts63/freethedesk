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
 */
export const KINGSLEY_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Kingsley:'],
    accentTitle: 'websites that win local work',
    lead: 'Custom web design for Kingsley businesses, from the shops at Kingsley Village to the trades and services run from home between the freeway and Wanneroo Road. Three packages, each at a fixed price.',
    trustLine: 'Fixed prices · The site is yours · Based in Dianella',
  },
  packages: {
    keyword: 'Web design Kingsley',
    title: 'Kingsley website design packages',
    lead: 'Fixed prices: half upfront, the rest before launch. Online shops and bookings are add-ons.',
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
      id: 'found',
      label: 'Local SEO Kingsley',
      title: 'Found beyond Kingsley:',
      accentTitle: 'a page for each suburb you serve',
      description:
        'Your customers are in Woodvale, Greenwood, Padbury and Duncraig as well as Kingsley, and many of them search by the name of their own suburb. So every service gets its own page, titled the way people search for it, and Growth adds up to five suburb pages: Kingsley and the four suburbs you most want work from. Structured data tells Google what you do and where you do it.',
      picture: '/images/guides/small-business-seo-perth.webp',
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'map',
      label: 'Google Business Profile',
      title: 'On the map:',
      accentTitle: 'with or without a shopfront',
      description:
        'If you run the business from home or from a ute, there is no shopfront to pin on the map. Google lets a business that travels to its customers hide its street address and list the suburbs it serves instead. On Growth we set your Business Profile up that way, with a review link and QR cards, and the website names the same suburbs, so the two agree.',
      picture: '/images/pages/google-business-profile-optimisation.webp',
      link: {
        label: 'What profile optimisation covers',
        href: '/google-business-profile-optimisation',
      },
    },
    {
      id: 'phone',
      label: 'Mobile web design',
      title: 'Built for the phone:',
      accentTitle: 'one tap to call you',
      description:
        'People look for local help on a phone, wherever they happen to be. We design every page for that screen first and write it in custom code, with no plugins or page builder to slow it down. Tap-to-call and an enquiry form are on every page, next to your reviews and photos of your work.',
      picture: '/images/redesign/why-not-wordpress.webp',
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
        'No. Google lets a business that travels to its customers hide its street address on its Business Profile and list the suburbs it serves instead. The website can name Kingsley and those suburbs without giving your home address. Setting the profile up this way is part of Growth, and our free Business Profile report says what to change on a profile you already have.',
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
