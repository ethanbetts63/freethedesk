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
 * /web-design-inglewood (owner, 2026-12-06): one of four suburb pages for the northern suburbs
 * whose searches had the fewest pages aimed at them. Read on 2026-12-06, the first page for "web
 * design inglewood" held two pages written for Inglewood, both from sites with a page for every
 * suburb; the rest were directories and other agencies' pages.
 *
 * It is written for Inglewood, not copied with the name swapped; why is at the top of the Kingsley
 * page's copy. Its local facts were checked against Wikipedia on 2026-12-06: Beaufort Street as
 * the suburb's commercial strip, the suburbs that border it and the 6052 postcode.
 *
 * Only facts we can stand behind: we are in Dianella, which borders Inglewood to the north, and no
 * client of ours is in Inglewood. The case study is the dealership's and says so.
 */
export const INGLEWOOD_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Inglewood:'],
    accentTitle: 'websites that bring people in',
    lead: 'Custom web design for Inglewood businesses, from the shops, cafes and clinics along Beaufort Street to the services run from the streets behind it. Three packages, each at a fixed price.',
    trustLine: 'Fixed prices · The site is yours · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Inglewood',
    title: 'Inglewood website design packages',
    lead: 'Fixed prices: half upfront, the rest before launch. Online shops and bookings are add-ons.',
  },
  nudge: 'Not sure which package your business needs?',
  introduction: {
    eyebrow: 'Web design in Inglewood',
    title: 'What should an Inglewood',
    accentTitle: 'website do?',
    body: 'People choose where to eat, shop or book before they leave the house, with a phone in their hand. On Beaufort Street that means your website is often seen before your front door is. It has to show up when they search, look as good as the place itself, and lead to a booking, a call or a visit.',
  },
  sections: [
    {
      id: 'found',
      label: 'Local SEO Inglewood',
      title: 'Found in Inglewood searches:',
      accentTitle: 'not lost to the next suburb',
      description:
        "Inglewood shares Beaufort Street with Mount Lawley on one side and Bedford on the other, so a competitor a few blocks away may be listed under a different suburb's name. Every service gets its own page, titled the way people search for it, with structured data that tells Google what you do and exactly where you are. Growth adds up to five suburb pages, so you can be found in Mount Lawley, Bedford and Maylands as well, and optimises your Google Business Profile.",
      picture: '/images/guides/business-not-showing-up-on-google.webp',
      link: {
        label: 'What profile optimisation covers',
        href: '/google-business-profile-optimisation',
      },
    },
    {
      id: 'bookings',
      label: 'Bookings and online shops',
      title: 'More than a brochure:',
      accentTitle: 'online bookings and an online shop',
      description:
        'A restaurant needs its menu and a way to book a table. A salon or a clinic needs appointments. A shop may want to sell online as well as over the counter. Online booking and an online shop are add-ons to any package, quoted on a call before any work starts, and a menu can be a proper page instead of a PDF, so it opens fast on a phone with no pinching and zooming.',
      picture: '/images/pages/website-development.webp',
      link: BUILT_SITE_LINK,
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Designed around your photos:',
      accentTitle: 'quick, even with pictures',
      description:
        'An Inglewood business usually has something worth looking at: the room, the food, the finished work. We design each page for the phone first, around your own photos and words, with your reviews and a call button within reach. Custom code, with no plugins or page builder underneath, loads only what each page needs, so the site stays quick with pictures on it.',
      picture: '/images/redesign/why-not-wordpress.webp',
      link: {
        label: 'Website builder or web designer?',
        href: '/website-builder-vs-web-designer-perth',
      },
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `A Perth site we rebuilt: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `We rebuilt the site of Scooter Shop, a Perth scooter dealership, as one custom-coded site with its stock, servicing and licensing in one place. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}. An Inglewood site gets the same groundwork: a page for each search, structured data and every old address redirected.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
    link: { phrase: 'every old address redirected', href: '/website-migration-seo-perth' },
  },
  faq: {
    label: 'Inglewood web design questions',
    title: 'Inglewood web design: common questions.',
    items: inglewoodFaqs,
  },
  call: {
    title: 'Ready to bring more people in?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function inglewoodFaqs(prices: ServicePrices): FaqItem[] {
  return [
    costFaq('Inglewood'),
    {
      question: 'Do you build websites for businesses in Inglewood?',
      answer:
        'Yes. We are a web design team based in Dianella, the suburb directly north of Inglewood, and we build for businesses across Perth. It starts with a phone call about your business and what you want the site to do.',
    },
    {
      question: 'Will my business show up when people search in Inglewood?',
      answer:
        'It is built to. Each service gets its own page naming Inglewood, structured data gives your address, and on Growth your Business Profile is optimised to match. Nobody can promise a position on Google, and we do not, but Search Console is set up at launch so you can see the searches you appear in.',
    },
    {
      question: 'There is more than one Inglewood. Will Google know mine is in Perth?',
      answer:
        'Yes. Structured data on the site gives your full address, down to Inglewood WA 6052, and your Business Profile pins you on the map. Google also answers local searches from where the searcher is, so someone in Perth looking for a cafe in Inglewood is shown Beaufort Street, not California.',
    },
    {
      question: 'Can customers book a table or an appointment through the site?',
      answer:
        'Yes. Online booking is an add-on to any package, quoted on the call before any work starts. If you already use a booking system, connecting the site to it is quoted the same way.',
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Do you work in the suburbs around Inglewood?',
      answer:
        'Yes. Mount Lawley, Bedford, Maylands, Bayswater and Yokine all border Inglewood, as does Dianella, where we are based. There are pages like this one for Mirrabooka, Noranda, Kingsley and Subiaco, and our website development page covers the rest of Perth.',
      links: [
        { phrase: 'Mirrabooka', href: '/web-design-mirrabooka' },
        { phrase: 'Noranda', href: '/web-design-noranda' },
        { phrase: 'Kingsley', href: '/web-design-kingsley' },
        { phrase: 'Subiaco', href: '/web-design-subiaco' },
        { phrase: 'website development page', href: '/website-development' },
      ],
    },
  ];
}
