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
 *
 * Its four sections follow the website page's topics, in their own words (owner, 2026-12-30).
 */
export const INGLEWOOD_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Inglewood:'],
    accentTitle: 'websites that bring people in',
    lead: 'Custom web design for Inglewood businesses, from the shops, cafes and clinics along Beaufort Street to the services run from the streets behind it. Choose from three packages, each with its price fixed.',
    trustLine: 'Fixed prices · You own the site · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Inglewood',
    title: 'Inglewood website design packages',
    lead: 'Every price is fixed. A business with a website to update sees a preview before paying, then pays half upfront for the full build and the rest before launch. Taking bookings or selling online is an add-on.',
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
      id: 'seo',
      label: 'Local SEO Inglewood',
      title: 'Found in Inglewood searches:',
      accentTitle: 'not lost to the next suburb',
      description:
        "Inglewood shares Beaufort Street with Mount Lawley and Bedford, so a competitor a few blocks away may be listed under a different suburb's name. Your service pages say Inglewood, and structured data gives Google your exact address. Growth adds up to five suburb pages, such as Mount Lawley, Bedford and Maylands, and optimises your Google Business Profile.",
      picture: TOPIC_SCENES.seo,
      link: {
        label: 'Your free Business Profile report',
        href: '/google-business-profile-optimisation',
      },
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Quick, even with pictures:',
      accentTitle: 'and a menu that is a real page',
      description:
        'Photos of the food, the room or the finished work help people choose, and they can also slow a site down. We keep the rest light: custom code, and no page builder running underneath. A menu can be a proper page instead of a PDF, so nobody has to pinch and zoom to read it.',
      picture: TOPIC_SCENES.speed,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'More than a brochure:',
      accentTitle: 'online bookings and an online shop',
      description:
        'A restaurant needs tables booked, a salon or a clinic needs appointments, and a shop may want to sell after it closes for the day. We develop the site around that job. Online booking and an online shop are add-ons to any package, quoted on a call before any work starts.',
      picture: TOPIC_SCENES.development,
      link: {
        label: 'Website builder or web designer?',
        href: '/website-builder-vs-web-designer-perth',
      },
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Designed around your photos:',
      accentTitle: 'a site that looks like the place',
      description:
        'A cafe, a clinic and a homewares shop should not look alike online. We lay out each page around your own pictures and words, for a phone screen first, so visitors recognise the place when they arrive. Your opening hours, your reviews and the call button are never far away.',
      picture: TOPIC_SCENES.design,
      link: BUILT_SITE_LINK,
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
      question: 'Do you work with Inglewood businesses?',
      answer:
        'Yes. Dianella, where we are based, is directly north of Inglewood, and our work covers all of Perth. We begin on the phone, with your business and what you want the site to do.',
    },
    {
      question: 'Will people searching in Inglewood find my business?',
      answer:
        'The site gives them every chance to: a page for each service that names Inglewood, your address in the structured data and, on Growth, a Business Profile that matches. Where you place is up to Google, so we make no promise about it. Search Console, set up at launch, shows you the searches you appear in.',
    },
    {
      question: 'There is more than one Inglewood. Will Google know mine is in Perth?',
      answer:
        'Yes. Structured data on the site gives your full address, down to Inglewood WA 6052, and your Business Profile pins you on the map. Google also answers local searches from where the searcher is, so someone in Perth looking for a cafe in Inglewood is shown Beaufort Street, not California.',
    },
    {
      question: 'Can customers book a table or an appointment through the site?',
      answer:
        'Yes. We add online booking to any package for a quoted price. If you already use a booking system, connecting the site to it is quoted the same way.',
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Which suburbs near Inglewood do you cover?',
      answer:
        'All of them. Mount Lawley, Bedford, Maylands, Bayswater and Yokine border Inglewood, as does Dianella, where we are based. There are pages like this one for Mirrabooka, Noranda, Kingsley and Subiaco, and our website development page covers the rest of Perth.',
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
