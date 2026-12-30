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
 * /web-design-mirrabooka (owner, 2026-12-06): one of four suburb pages for the northern suburbs
 * whose searches had the fewest pages aimed at them. Read on 2026-12-06, the first page for "web
 * design mirrabooka" held two pages written for Mirrabooka, both from sites with a page for every
 * suburb; the rest were directories and other agencies' pages.
 *
 * It is written for Mirrabooka, not copied with the name swapped; why is at the top of the
 * Kingsley page's copy. Its local facts were checked on 2026-12-06: the neighbouring suburbs and
 * the bus station (twelve stands, fourteen routes) against Wikipedia, the store count against The
 * Square's own site, and Malaga's industrial area against the City of Swan.
 *
 * Only facts we can stand behind: we are in Dianella, which borders Mirrabooka to the south, and
 * no client of ours is in Mirrabooka. The case study is the dealership's and says so.
 */
export const MIRRABOOKA_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Mirrabooka:'],
    accentTitle: 'websites built to be found nearby',
    lead: 'Custom web design for Mirrabooka businesses, by a team based in Dianella, the next suburb south. Three packages, each at a fixed price.',
    trustLine: 'Fixed prices · The site is yours · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Mirrabooka',
    title: 'Mirrabooka website design packages',
    lead: 'Fixed prices: half upfront, the rest before launch. Online shops and bookings are add-ons.',
  },
  nudge: 'Not sure which package fits your business?',
  introduction: {
    eyebrow: 'Web design in Mirrabooka',
    title: 'What a Mirrabooka website',
    accentTitle: 'has to do',
    body: 'Mirrabooka is where the suburbs around it come to shop and change buses. The Square has more than 100 stores, and more than a dozen bus routes meet at the station. It draws people from Balga, Nollamara, Westminster and Koondoola, and they decide where to go on their phones. A website is how your business gets onto that screen.',
  },
  sections: [
    {
      id: 'nearby',
      label: 'Local SEO Mirrabooka',
      title: 'Found by people nearby:',
      accentTitle: 'on the map and in search',
      description:
        'Someone searching "dentist near me" from The Square car park is minutes from your door. Whether they see you depends on what Google knows about your business: what you do, where you are and what your customers say about you. Every package gives each service its own page, with structured data that states your address and service area. Growth adds your Google Business Profile optimised, which is where the map results come from.',
      picture: '/images/pages/google-business-profile-optimisation.webp',
      link: {
        label: 'Why a business does not show up on Google',
        href: '/business-not-showing-up-on-google',
      },
    },
    {
      id: 'phone',
      label: 'Mobile web design',
      title: 'Made for a phone:',
      accentTitle: 'fast on mobile data',
      description:
        'Those searches are made on a phone, often on mobile data and with a minute to spare. Custom code loads only what each page needs, with no plugins or page builder underneath, so your page is open before they try the next result. What they came for comes first: what you do, where you are, when you are open and a button that rings you.',
      picture: '/images/redesign/why-not-wordpress.webp',
      link: BUILT_SITE_LINK,
    },
    {
      id: 'suburbs',
      label: 'Suburb pages',
      title: 'Beyond Mirrabooka:',
      accentTitle: 'found in the suburbs you serve',
      description:
        'If you travel to your customers, Mirrabooka is only one of the names they search by. Growth adds up to five suburb pages, so a cleaner or an electrician based here can also be found in Balga, Nollamara, Westminster and Dianella, each on its own page. The same goes for a workshop or a supplier in the Malaga industrial area next door.',
      picture: '/images/guides/small-business-seo-perth.webp',
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `Built the same way for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `We rebuilt a Perth scooter dealership's site as one custom-coded site, with a page for each search and every old address redirected. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}. A Mirrabooka site is built the same way.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
    link: { phrase: 'every old address redirected', href: '/website-migration-seo-perth' },
  },
  faq: {
    label: 'Mirrabooka web design questions',
    title: 'Mirrabooka web design: common questions.',
    items: mirrabookaFaqs,
  },
  call: {
    title: 'Ready to be found in Mirrabooka?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function mirrabookaFaqs(prices: ServicePrices): FaqItem[] {
  return [
    costFaq('Mirrabooka'),
    {
      question: 'Do you build websites for businesses in Mirrabooka?',
      answer:
        'Yes. We are a web design team based in Dianella, the suburb directly south of Mirrabooka, and we build for businesses across Perth. It starts with a phone call about what you do and the customers you want more of.',
    },
    {
      question: 'Will my business show up when people search in Mirrabooka?',
      answer:
        'It is built to. Local results go to the businesses Google knows most about: what they do, where they are and what their customers say. Your site gives each service its own page and states where you are and when you are open, and on Growth your Business Profile is optimised to match, which is where the map results come from. Nobody can promise a position on Google, and we do not.',
    },
    {
      question: 'I have a shop at The Square. Do I need my own website?',
      answer:
        "Yes, if you want to be found by people who are not already in the centre. A shopping centre lists its stores, but a listing is a line in someone else's directory. Your own site says what you sell, can be found by a search for the service itself, and stays yours if you ever move.",
    },
    {
      question: 'My customers are in Balga, Nollamara and Girrawheen too. Can the site cover them?',
      answer: `Yes. Growth includes up to five suburb pages, one for each place you want work from, and more can be added after launch at ${prices.hourlyRate} an hour, quoted before we start. Each service still gets its own page, so a search for the service and a search for the suburb both have somewhere to land.`,
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Do you work in the suburbs around Mirrabooka?',
      answer:
        "Yes. We are in Dianella, on Mirrabooka's southern edge, and build for businesses across Perth. There are pages like this one for Noranda, Inglewood, Kingsley and Subiaco, and our website development page covers everywhere else.",
      links: [
        { phrase: 'Noranda', href: '/web-design-noranda' },
        { phrase: 'Inglewood', href: '/web-design-inglewood' },
        { phrase: 'Kingsley', href: '/web-design-kingsley' },
        { phrase: 'Subiaco', href: '/web-design-subiaco' },
        { phrase: 'website development page', href: '/website-development' },
      ],
    },
  ];
}
