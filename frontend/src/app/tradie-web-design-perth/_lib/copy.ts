import {
  AFTER_LAUNCH,
  BUILT_SITE_LINK,
  HOW_IT_WORKS_FAQ,
  PAYMENT_ORDER,
  WEBSITE_PLANS,
} from '@/app/website-development/_lib/packages';
import type { WebsitePageCopy } from '@/app/website-development/_lib/pageCopy';
import { SCOOTER_SHOP_GROWTH } from '@/lib/caseStudies';
import type { ServicePrices } from '@/lib/servicePricing';
import type { FaqItem } from '@/types/FaqItem';

/**
 * The tradie page's words (owner, 2026-12-06): the website page's layout, written for trades. Its
 * searches are the ones Google completes and advertisers bid on: "tradie web design perth",
 * "tradie websites perth", "tradie website design" and "websites for tradies". Read on 2026-12-06,
 * the first page for the first of them had two sites that looked about five months old, which is
 * why this search was chosen.
 *
 * It claims no trade client, because there is none yet: the case study is the dealership's and
 * says so. It gives no build time either, since no page of ours states one.
 */
export const TRADIE_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Tradie web design Perth:'],
    accentTitle: 'websites that win work',
    lead: 'Websites for Perth tradies, built to turn a Google search into a call or a quote request. Three packages, each at a fixed price.',
    trustLine: 'Fixed prices · The site is yours · Perth-based',
  },
  packages: {
    keyword: 'Tradie web design',
    title: 'Tradie website design packages',
    lead: `Already have a website? ${PAYMENT_ORDER} Online booking and Google Ads are add-ons.`,
  },
  nudge: 'Not sure which package suits your trade?',
  introduction: {
    eyebrow: 'How our tradie websites work',
    title: 'What does a',
    accentTitle: 'tradie website need?',
    body: 'To be found when someone searches for your trade in their suburb, to open fast on a phone, and to make ringing you the easiest thing on the page. Every package is built around those three.',
  },
  sections: [
    {
      id: 'found',
      label: 'Tradie SEO',
      title: 'Tradie websites built to rank:',
      accentTitle: 'a page for every job you do',
      description:
        'Nobody searches for "quality workmanship". They search for "blocked drain Joondalup" or "switchboard upgrade Morley". So every service gets its own page, titled the way your customers search for it, with structured data that tells Google what you do and where you work. Growth adds up to five suburb pages and your Google Business Profile optimised, which is where the map results come from.',
      picture: '/images/pages/tradie-web-design-perth.webp',
      link: { label: 'The four SEO basics, explained', href: '/small-business-seo-perth' },
    },
    {
      id: 'mobile',
      label: 'Mobile tradie websites',
      title: 'Built for the phone:',
      accentTitle: 'fast, even on mobile data',
      description:
        'A customer with a leaking roof is searching on their phone, not at a desk. Custom code loads only what each page needs, with no plugins or page builder underneath, so your pages open fast on mobile data. A slow page hands the call to the next tradie in the results.',
      picture: '/images/redesign/why-not-wordpress.webp',
      link: BUILT_SITE_LINK,
    },
    {
      id: 'calls',
      label: 'Tradie website design',
      title: 'Designed to get the call:',
      accentTitle: 'from search to quote request',
      description:
        'Tap-to-call and a quote form are on every page, one thumb away. Around them go the things a customer checks before they ring: your reviews, photos of finished jobs, the suburbs you cover and your licence number.',
      picture: '/images/pages/website-development.webp',
      link: BUILT_SITE_LINK,
    },
  ],
  caseStudy: {
    label: 'Web design case study',
    title: `The same build for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `Scooter Shop is a Perth dealership, not a trade, but its site was built the way yours would be: custom code, a page for each search and every old address redirected. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
  },
  faq: {
    label: 'Tradie website questions',
    title: 'Tradie websites Perth: common questions.',
    items: tradieFaqs,
  },
  call: {
    title: 'Ready for a website that wins you work?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function tradieFaqs(prices: ServicePrices): FaqItem[] {
  const [basic, growth, complete] = WEBSITE_PLANS;
  return [
    {
      question: 'How much does a tradie website cost in Perth?',
      answer: `Our tradie web design prices are fixed: Basic is ${basic.price}, Growth ${growth.price} and Complete ${complete.price}, each with a round of changes before it goes live. If you already have a website, you see a preview of your updated site before you pay anything. Then it's half upfront for the full build and half before launch. ${AFTER_LAUNCH} Add-ons such as online booking are quoted on a call before any work starts. Our guide to what a website costs in Perth sets these prices beside the ranges other Perth studios publish.`,
      links: [{ phrase: 'what a website costs in Perth', href: '/website-cost-perth' }],
    },
    {
      question: 'Which trades do you build websites for?',
      answer:
        'Any trade or home service in Perth: plumbers, electricians, builders, carpenters, cabinet makers, roofers, landscapers, painters, tilers, concreters, air conditioning installers and bathroom or kitchen renovators. The packages are the same for each. What changes is the pages, which follow the jobs you want more of.',
    },
    HOW_IT_WORKS_FAQ,
    {
      question: 'What is in each tradie website package?',
      answer:
        'Basic is the whole site: home, a page for each service, about and contact, with tap-to-call and an enquiry form on every page. Growth adds up to five suburb pages, three homepage variations, a page for each of your five best jobs, and your Google Business Profile optimised with a review link and QR cards. Complete adds five guides answering what your customers search for, and an SEO audit at three months with its fixes made.',
    },
    {
      question: 'I already have a website. Can you rebuild it?',
      answer:
        'Yes. Your words and photos come across, every old address is redirected to the page that replaces it, and the titles and wording that already rank are kept, so the Google rankings you have are not lost in the move. If the site is on WordPress, our WordPress redesign page covers the move in detail.',
      links: [{ phrase: 'WordPress redesign page', href: '/wordpress-web-design-perth' }],
    },
    {
      question: 'Will my website show up when people search for my trade in my suburb?',
      answer:
        'That is what the pages are for: one for each service, titled the way people search, with structured data naming your service area, and on Growth a page for each suburb you want work in and a Business Profile that matches. Nobody can promise a position on Google, and we do not. On Complete, an SEO audit at three months shows which searches you appear for and fixes what is holding you back.',
      links: [{ phrase: 'SEO audit', href: '/seo' }],
    },
    {
      question: 'Most of my work is word of mouth. Do I need a website?',
      answer:
        'Word of mouth gets checked. Many people who are given your name look you up before they ring, and a site with your services, your reviews and photos of your work is what they hope to find. A website also reaches the people who have nobody to ask, and search for the job instead.',
    },
    {
      question: 'Do I own my tradie website?',
      answer:
        'Yes. Your site, domain and Google accounts stay in your name. Once the site is paid for, the code is yours to use, change and move, with or without us. Ask and we send you a copy.',
    },
    {
      question: 'What does it cost to change the site after launch?',
      answer: `Faults reported in the first 30 days are fixed free. After that, changes such as new photos, another service or another suburb page are ${prices.hourlyRate} an hour, quoted before we start. ${AFTER_LAUNCH} Changes are not part of that fee.`,
    },
    {
      question: 'Can you add online booking or connect my job software?',
      answer:
        'Yes, as add-ons to any package, quoted on the call: online booking, an online shop, your enquiry form connected to the job software you already use, or a Google Ads campaign pointed at your new pages.',
    },
    {
      question: 'Where in Perth do you work?',
      answer:
        'We are based in Dianella and build websites for trades across Perth, from Joondalup and Wanneroo to Fremantle, Rockingham and Mandurah. It starts with a phone call, so where you are based makes no difference.',
    },
  ];
}
