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
 * /web-design-subiaco: the trial of one suburb page (2026-10-07). It shared the website page's
 * words until 2026-12-30, when the owner asked for its own.
 *
 * Its local facts were checked on 2026-12-30: the bordering suburbs, Rokeby Road and Hay Street as
 * the main commercial streets, the station at Rokeby Road's northern end and the two hospitals
 * against Wikipedia, and the Saturday farmers market against its own site.
 *
 * Only facts we can stand behind: we are in Dianella, not Subiaco, and no client of ours is there.
 * The case study is the dealership's and says so, and the page gives no build time.
 */
export const SUBIACO_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Web design and development'],
    accentTitle: 'in Subiaco',
    lead: 'Custom web design and development for Subiaco businesses, from Rokeby Road shopfronts to the clinics and offices off Hay Street. Each of the three packages has one fixed price.',
    trustLine: 'Fixed prices · The site is yours · A Perth team, based in Dianella',
  },
  packages: {
    keyword: 'Web design Subiaco',
    title: 'Subiaco website design packages',
    lead: 'One fixed price per package. With a site to update, you see a preview before any payment, then it is half upfront for the full build and the rest before launch. Booking systems and online shops can be added.',
  },
  nudge: 'Not sure which package would suit you?',
  introduction: {
    eyebrow: 'Web design in Subiaco',
    title: 'Who is looking for',
    accentTitle: 'your Subiaco business?',
    body: 'Some of them live around the corner. Others come in for dinner on Rokeby Road, an appointment at one of the hospitals or the Saturday farmers market, and use their phones to see what else is close by. Your website is where both find out what you do, and decide to ring, book or walk in.',
  },
  sections: [
    {
      id: 'seo',
      label: 'Local SEO Subiaco',
      title: 'Found in Subiaco and around it:',
      accentTitle: 'a page for each thing you do',
      description:
        'Subiaco borders West Leederville, Wembley, Daglish and Shenton Park, so your next customer may search by any of those names. Each service or treatment gets a page with a title that matches the search, and structured data gives Google your address. Growth adds up to five suburb pages.',
      picture: TOPIC_SCENES.seo,
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'speed',
      label: 'Website speed',
      title: 'Fast for people on foot:',
      accentTitle: 'no page builder to wait for',
      description:
        'Subiaco Station is at the northern end of Rokeby Road, and someone walking out of it may be looking up lunch or a clinic as they go. We write each page in custom code and leave out anything it does not use, so it opens quickly on a phone.',
      picture: TOPIC_SCENES.speed,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'development',
      label: 'Website development',
      title: 'Developed for your business:',
      accentTitle: 'a clinic is not a cafe',
      description:
        'A clinic, an office off Hay Street and a Rokeby Road shop need different pages, so we do not start from a template. We write yours from your own words, check names, prices and hours against what you gave us, and send the old addresses of any site you have now to the new pages.',
      picture: TOPIC_SCENES.development,
      link: BUILT_SITE_LINK,
    },
    {
      id: 'design',
      label: 'Website design',
      title: 'Web design that earns the visit:',
      accentTitle: 'for streets full of choice',
      description:
        'With so many places to eat, shop and book along Rokeby Road and Hay Street, people compare before they pick one. Your pages tell them early what you offer, what it is like inside and when you are open. From there, ringing you or sending an enquiry takes one tap.',
      picture: TOPIC_SCENES.design,
      link: BUILT_SITE_LINK,
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `A Perth business after its rebuild: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `The business is Scooter Shop, a Perth scooter dealership. We rebuilt its site in custom code, gave each search its own page and redirected every old address, and its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}. A Subiaco site would be built on the same foundations.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
  },
  faq: {
    label: 'Subiaco web design questions',
    title: 'Web design in Subiaco: common questions.',
    items: subiacoFaqs,
  },
  call: {
    title: 'Ready for a better Subiaco website?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function subiacoFaqs(prices: ServicePrices): FaqItem[] {
  return [
    costFaq('Subiaco'),
    {
      question: 'Do you have to be in Subiaco to build my site?',
      answer:
        'No. We are in Dianella and work with businesses across the metro area. We talk on the phone, you send us your photos and details, and you look over the finished site on a private link.',
    },
    {
      question: 'Will my website show up when people search for businesses in Subiaco?',
      answer:
        'That is what the SEO foundations are for: pages that name the suburbs you serve, structured data with your address and service area, and a Google Business Profile that matches. We cannot promise a position, and nor can anyone else. After launch, our SEO audits show which local searches you appear in and what would move you up.',
      links: [{ phrase: 'SEO audits', href: '/seo' }],
    },
    {
      question: 'I run a clinic. Can patients book online?',
      answer:
        'They can, with online booking added to your package. If your clinic already has a booking system, we can connect the site to that instead. Either way you know the price before you say yes.',
    },
    {
      question: 'Can the site bring in people from outside Subiaco?',
      answer: `That is the job of suburb pages. On Growth you choose up to five, and a Rokeby Road business might pick Shenton Park, Daglish, Jolimont, Wembley and West Leederville. Pages added after launch cost ${prices.hourlyRate} an hour, and you approve the quote first.`,
    },
    {
      question: 'What happens to the website and email I have now?',
      answer:
        'The titles and wording that already rank come across, and old links lead to the page that takes their place. We check your email before and after the domain moves. If you have no website yet, we build from the services, photos and details you give us.',
    },
    HOW_IT_WORKS_FAQ,
    OWNERSHIP_FAQ,
    supportFaq(prices),
    {
      question: 'Which other suburbs do you build for?',
      answer:
        'Any in Perth. Inglewood, Noranda, Mirrabooka and Kingsley each have a page of their own, and our website development page is written for the whole city.',
      links: [
        { phrase: 'Inglewood', href: '/web-design-inglewood' },
        { phrase: 'Noranda', href: '/web-design-noranda' },
        { phrase: 'Mirrabooka', href: '/web-design-mirrabooka' },
        { phrase: 'Kingsley', href: '/web-design-kingsley' },
        { phrase: 'website development page', href: '/website-development' },
      ],
    },
  ];
}
