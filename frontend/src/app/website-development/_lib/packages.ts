import type { Plan } from '@/lib/plans';
import {
  money,
  WEBSITE_HOSTING_MONTHLY,
  WEBSITE_PACKAGE_PRICES,
  type ServicePrices,
  type WebsitePackageCode,
} from '@/lib/servicePricing';
import type { FaqItem } from '@/types/FaqItem';

/**
 * After launch: the monthly fee and what it covers, in the words of the sample email the owner
 * approved on 2026-12-15. No GST wording: the business is not registered (owner, 2026-12-15).
 */
export const AFTER_LAUNCH = `After launch, hosting and security updates are ${money(WEBSITE_HOSTING_MONTHLY)} a month, with no lock-in contract.`;

/** The line under the package cards: true of all three. */
export const PACKAGES_NOTE = `${AFTER_LAUNCH} The site and domain stay in your name.`;

/** The line under that one, word for word as the owner approved it (2026-12-23). */
export const TAX_NOTE =
  'A website for your business is generally tax deductible, and many small businesses can claim the full cost in the year it goes live. Check with your accountant.';

/**
 * When a customer pays (owner, 2026-12-30): a preview of their updated site first, before anything is
 * paid, then half for the full build and the rest before launch. The preview is of a site to update,
 * so a page that also sells to a business with none asks "Already have a website?" first.
 */
export const PAYMENT_ORDER =
  'See a preview of your updated site before you pay anything. Every package is a fixed price: half upfront for the full build, the rest before launch.';

/** The three packages, by what the site does rather than how many pages it has (owner, 2026-11-21). */
export const WEBSITE_PLANS: Plan<WebsitePackageCode>[] = [
  {
    code: 'basic',
    name: 'Basic',
    price: money(WEBSITE_PACKAGE_PRICES.basic),
    cadence: 'fixed price',
    summary: 'Your current site, rebuilt to bring in enquiries.',
    features: [
      'Home, a page for each service, about and contact',
      'Your own words and photos, laid out for phones first',
      'Enquiry form and tap-to-call on every page',
      'SEO foundations, and your old addresses redirected',
      'Search Console and Analytics set up',
      'A round of changes before it goes live',
    ],
  },
  {
    code: 'growth',
    name: 'Growth',
    price: money(WEBSITE_PACKAGE_PRICES.growth),
    cadence: 'fixed price',
    summary: 'More pages to land on, for more of the searches you want.',
    features: [
      'Everything in Basic',
      'Up to five suburb pages',
      'Three homepage variations, each for a search you want',
      'A page for each of your five best jobs',
      'Google Business Profile optimised, with a review link and QR cards',
    ],
    recommended: true,
  },
  {
    code: 'complete',
    name: 'Complete',
    price: money(WEBSITE_PACKAGE_PRICES.complete),
    cadence: 'fixed price',
    summary: 'Growth, plus guides and a search audit after launch.',
    features: [
      'Everything in Growth',
      'Five guides answering what your customers search',
      'An SEO audit at three months, and its fixes made',
    ],
  },
];

/** The link under a section to the site the case study is about. In a new tab: the reader is mid-page. */
export const BUILT_SITE_LINK = {
  label: 'See a site we built',
  href: '/portfolio/scooter-shop',
  newTab: true,
} as const;

/** The same call and the same payment on every website page. */
export const HOW_IT_WORKS_FAQ: FaqItem = {
  question: 'How does it work, and when do I pay?',
  answer:
    'It starts with a short call about what you do, where you work and the jobs you want more of. If you already have a website, we show you a preview of your updated site before you pay anything. If you go ahead, you pay half upfront for the full build and review the finished site on a private link, with one round of changes included. You pay the rest before it goes live on your own domain.',
};

/** What a website costs, asked the way the page's own place is searched. */
export function costFaq(place: string): FaqItem {
  const [basic, growth, complete] = WEBSITE_PLANS;
  return {
    question: `How much does website design cost in ${place}?`,
    answer: `Our web design prices are fixed: Basic is ${basic.price}, Growth ${growth.price} and Complete ${complete.price}, each with a round of changes before launch. ${AFTER_LAUNCH} Online shops, bookings and connected tools are extra, quoted on a call before any work starts. Our guide to what a website costs in Perth sets these beside the ranges other Perth studios publish.`,
    links: [{ phrase: 'what a website costs in Perth', href: '/website-cost-perth' }],
  };
}

/** Who holds the site once it is paid for: the same answer on the website page and every suburb page. */
export const OWNERSHIP_FAQ: FaqItem = {
  question: 'Do I own the website?',
  answer:
    'Yes. The site and domain stay in your name, as do your Google accounts, and once the site is paid for the code is yours to use, change and move, with or without us. Ask and we send you a copy.',
};

/** After launch: the monthly fee, then changes at the hourly rate the admin has set. */
export function supportFaq(prices: ServicePrices): FaqItem {
  return {
    question: 'Do you offer website support and maintenance after launch?',
    answer: `Yes. ${AFTER_LAUNCH} Faults reported in the first 30 days are fixed free. Changes are not part of the monthly fee: they are ${prices.hourlyRate} an hour, quoted before we start.`,
  };
}
