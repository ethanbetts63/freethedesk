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
 *
 * Its four sections follow the website page's topics, in their own words (owner, 2026-12-30).
 */
export const MIRRABOOKA_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design Mirrabooka:'],
    accentTitle: 'websites built to be found nearby',
    lead: 'Custom web design for Mirrabooka businesses, by a team based in Dianella, the next suburb south. Three packages, three fixed prices.',
    trustLine: 'Fixed prices · The site is yours · Based next door in Dianella',
  },
  packages: {
    keyword: 'Web design Mirrabooka',
    title: 'Mirrabooka website design packages',
    lead: 'Have a site already? We show you a preview of the updated one before you pay. The full build is then half upfront and the rest before it goes live, at a fixed price. An online shop or bookings can be added.',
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
      id: 'seo',
      label: 'Local SEO Mirrabooka',
      title: 'Found by people nearby:',
      accentTitle: 'on the map and in search',
      description:
        'Someone searching "dentist near me" from The Square car park is minutes from your door. To show you, Google has to know what you do and where you are, so each service gets its own page and your address goes into the structured data. Growth adds your Google Business Profile optimised, which is where map results come from.',
      picture: TOPIC_SCENES.seo,
      link: {
        label: 'Why a business does not show up on Google',
        href: '/business-not-showing-up-on-google',
      },
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Fast on mobile data:',
      accentTitle: 'for people already on their way',
      description:
        'Picture a customer on a bus into Mirrabooka, looking for lunch, a haircut or a chemist with a minute to spare. Custom code sends their phone only what the page needs, with nothing extra from a theme or a plugin, so there is less to wait for.',
      picture: TOPIC_SCENES.speed,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'Developed for your kind of business:',
      accentTitle: 'from The Square to Malaga',
      description:
        'A shop needs its hours and what it stocks. A cleaner or an electrician needs the suburbs they cover, and Growth has room for five, such as Balga, Nollamara, Westminster and Dianella. A workshop in the Malaga industrial area needs its trade customers to find it. We build the pages for yours, then test them on phones and desktops.',
      picture: TOPIC_SCENES.development,
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'The answers come first:',
      accentTitle: 'what you do, where, and when you are open',
      description:
        'Before they come to you, people want to know if you are open, how to get there and what other customers thought. Those go at the top in plain labels, beside a button that rings you. Photos of your own shop or work follow, so a new customer knows what to expect.',
      picture: TOPIC_SCENES.design,
      link: BUILT_SITE_LINK,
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
      question: 'Are you close to Mirrabooka?',
      answer:
        'Yes, next door. We are a web design team based in Dianella, the suburb directly south, and we build for businesses across Perth. The first step is a phone call about what you do and the customers you want more of.',
    },
    {
      question: 'What decides which businesses show up in a Mirrabooka search?',
      answer:
        'Mostly what Google knows about them: what they do, where they are and what their customers say. Your site gives each service its own page and states where you are and when you are open, and on Growth your Business Profile is optimised to match, which is where the map results come from. No web designer controls the order, so we do not promise you a place in it.',
    },
    {
      question: 'I have a shop at The Square. Do I need my own website?',
      answer:
        "Yes, if you want to be found by people who are not already in the centre. A shopping centre lists its stores, but a listing is a line in someone else's directory. Your own site says what you sell, can be found by a search for the service itself, and stays yours if you ever move.",
    },
    {
      question: 'My customers are in Balga, Nollamara and Girrawheen too. Can the site cover them?',
      answer: `Yes. Growth includes up to five suburb pages, one for each place you want work from, and extra ones after launch are ${prices.hourlyRate} an hour, with a quote first. Each service still gets its own page, so a search for the service and a search for the suburb both have somewhere to land.`,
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
