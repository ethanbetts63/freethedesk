import {
  AFTER_LAUNCH,
  HOW_IT_WORKS_FAQ,
  OWNERSHIP_FAQ,
  WEBSITE_PLANS,
} from '@/app/website-development/_lib/packages';
import type { WebsitePageCopy } from '@/app/website-development/_lib/pageCopy';
import { SCOOTER_SHOP_GROWTH } from '@/lib/caseStudies';
import type { FaqItem } from '@/types/FaqItem';

/* Google's own pages, read 2026-12-23: every statement about Google below comes from one of them. */
const GOOGLE_SECURITY_ISSUES = 'https://support.google.com/webmasters/answer/9044101';
const GOOGLE_COMPROMISED_SITES = 'https://support.google.com/adspolicy/answer/15938376';
const GOOGLE_HOW_SITES_ARE_HACKED =
  'https://web.dev/articles/top-ways-sites-get-hacked-by-spammers';

function scene(name: string, alt: string) {
  return { src: `/images/hacked-website-perth/${name}-square.svg`, alt, width: 1080, height: 1080 };
}

/**
 * The hacked-website page's words (owner, 2026-12-23). Its searches are the ones Google completes in
 * Australia: "wordpress website keeps getting hacked", "google ads compromised site", "my website has
 * been hacked and redirected" and "my website has been hacked what do i do". Redesign searches stay
 * with /wordpress-web-design-perth.
 *
 * What it must not say: that a new site can't be hacked, that we have replaced a hacked site before
 * (we have not; the case study leaves hacking out, owner, 2026-12-23), or how long a job will take. "As
 * fast as 24 hours" in an emergency is the owner's only claim on speed.
 */
export const HACKED_COPY: WebsitePageCopy = {
  hero: {
    titleLines: ['Hacked website in Perth?'],
    accentTitle: 'Replace it at a fixed price',
    lead: 'A whole new website for your Perth business, built from your own pages, words and photos. Three packages, each at a fixed price. In an emergency, as fast as 24 hours.',
    trustLine: 'Fixed prices · The site is yours · Perth-based',
  },
  packages: {
    keyword: 'Hacked website replacement',
    title: 'Website replacement packages',
    lead: "The same packages and prices as every website we build. See a preview of your new site before you pay anything, then it's half upfront for the full build, the rest before launch. A more complex site sits in a higher package.",
  },
  nudge: 'Not sure which package your hacked site needs?',
  introduction: {
    eyebrow: 'How replacing a hacked website works',
    title: 'What do you get',
    accentTitle: 'instead of a clean-up?',
    body: "A whole new website. Your real pages are rebuilt in custom code, and none of the old site's code, theme or plugins comes with them. We don't clean hacked sites. We replace them.",
  },
  sections: [
    {
      id: 'today',
      label: 'What to do today',
      title: 'My website has been hacked:',
      accentTitle: 'four free steps for today',
      description:
        "Call your web host, tell them, and ask if they hold a clean backup. Change your passwords for the website, hosting, domain and email. Open the Security Issues report in Google Search Console to see what Google has found. If you run Google Ads, pause them so you're not paying for clicks to a hacked page.",
      picture: scene(
        'first-steps',
        'Animated scene: a visitor opens a made-up plumber’s website and is redirected to a spam page. Below it, four steps are ticked off in turn: call your web host, change your passwords, check Search Console and pause your ads.',
      ),
      link: {
        label: "Google's guide to the Security Issues report",
        href: GOOGLE_SECURITY_ISSUES,
        newTab: true,
      },
    },
    {
      id: 'clean-or-replace',
      label: 'Clean it or replace it',
      title: 'WordPress website keeps getting hacked?',
      accentTitle: 'When to stop cleaning',
      description:
        'If your site is recent and your host has a clean backup, cleaning it is often the better choice. Replace it when it has been cleaned and hacked again, when nobody can tell you how they got in, or when it was due for a rebuild anyway.',
      picture: scene(
        'clean-or-replace',
        'Animated scene: a website goes round a loop, hacked, cleaned, hacked again, cleaned again. Then the old site drops away and a new one takes its place, with a fixed price tag on it.',
      ),
      link: { label: 'What WordPress really costs', href: '/wordpress-website-cost-perth' },
    },
    {
      id: 'what-comes-across',
      label: 'What comes across',
      title: 'Your real pages move.',
      accentTitle: 'The planted ones stay behind',
      description:
        "Hackers often add spam pages you never wrote. We go through the old site and bring across your real pages, words and photos, and redirect their old addresses to the new site. The planted pages are left behind, and their addresses don't redirect to you.",
      picture: scene(
        'what-comes-across',
        'Animated scene: an old website’s list holds three real pages, a photo and three planted spam pages. The spam pages fall away one by one, and the real pages and the photo move into a new website.',
      ),
      link: { label: 'How a move keeps your rankings', href: '/website-migration-seo-perth' },
    },
    {
      id: 'google',
      label: 'Google warnings and ads',
      title: 'Google Ads says compromised site?',
      accentTitle: "What a new site does and doesn't fix",
      description:
        "Google disapproves ads that lead to a hacked site. A new site leaves the hacked code behind, but it doesn't clear a Google warning straight away. You ask for a review in Search Console, and Google says that can take from a few days to a few weeks.",
      picture: scene(
        'google-review',
        'Animated scene: a search result carries the label “This site may be hacked”. The new site goes live and a review is requested, but the label stays while Google reviews the site and the days pass. Only when the review is done does the label clear.',
      ),
      link: {
        label: "Google's compromised sites policy",
        href: GOOGLE_COMPROMISED_SITES,
        newTab: true,
      },
    },
  ],
  caseStudy: {
    label: 'Website rebuild case study',
    title: `What a rebuild did for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `Scooter Shop's website was rebuilt the way yours would be: custom code, a page for each search and every old address redirected. Its organic clicks grew ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}.`,
    points: [
      'A page for each search',
      'Old addresses redirected',
      'Structured data',
      'Measured in Search Console',
    ],
  },
  faq: {
    label: 'Hacked website questions',
    title: 'Hacked website Perth: common questions.',
    items: hackedFaqs,
  },
  call: {
    title: 'Ready to replace your hacked website?',
    picture: '/images/pages/website-redesign-perth.webp',
  },
};

function hackedFaqs(): FaqItem[] {
  const [basic, growth, complete] = WEBSITE_PLANS;
  return [
    {
      question: 'My website has been hacked. What do I do first?',
      answer:
        'Call your web host. They can tell you whether there is a clean backup from before the hack, and that decides most of what follows. Then change your passwords, starting with your email, because that is where the others get reset. After that, look at the Security Issues report in Search Console and pause any Google Ads. All of it is free, and worth doing whether you clean the site or replace it.',
      links: [{ phrase: 'Security Issues report', href: GOOGLE_SECURITY_ISSUES }],
    },
    {
      question: 'My website has been hacked and redirects to another site. Can you fix it?',
      answer:
        "We don't repair the old site. We replace it, and the new one is built without the old site's files, which is where these redirects are often hidden. They can be hard to see for yourself: Google says hackers often show them only to some visitors, such as people arriving from a search, so the site can look normal when you type in the address.",
      links: [{ phrase: 'Google says', href: GOOGLE_SECURITY_ISSUES }],
    },
    {
      question: 'Why does my WordPress website keep getting hacked?',
      answer:
        "Often because the way in was never closed. Google's list of the top ways sites get hacked includes stolen passwords, missed security updates and insecure themes and plugins, and cleaning up the pages fixes none of those. The sites we build have no WordPress, theme or plugins to keep updated. That doesn't make them impossible to hack, because no website is.",
      links: [{ phrase: 'top ways sites get hacked', href: GOOGLE_HOW_SITES_ARE_HACKED }],
    },
    {
      question: 'How fast can you replace a hacked website?',
      answer:
        'In an emergency, as fast as 24 hours. It depends on the site, so we promise the price and not a time. The one thing to have ready is access to your domain name, so it can be pointed at the new site. If someone else registered it for you, ask them for the login today.',
    },
    {
      question: 'How much does it cost to replace a hacked website?',
      answer: `The same as any website we build. Basic is ${basic.price}, Growth ${growth.price} and Complete ${complete.price}, each a fixed price, and a more complex site sits in a higher package. ${AFTER_LAUNCH} Online shops, bookings and connected tools are extra, quoted on a call before any work starts.`,
    },
    HOW_IT_WORKS_FAQ,
    {
      question: "Will a new website remove Google's warning?",
      answer:
        "Not straight away. The warning is Google's, and so is the decision to lift it. Once the new site is live and the hacked pages are gone, you request a review in the Security Issues report. Google says a review can take from a few days to a few weeks, and that part is out of our hands and yours.",
      links: [{ phrase: 'request a review', href: GOOGLE_SECURITY_ISSUES }],
    },
    {
      question: 'Google Ads disapproved my ads for a compromised site. Will a new site fix that?',
      answer:
        "It deals with the cause, and then Google has to check. Under its compromised sites policy, you resubmit the ads once the site is fixed and allow up to 72 hours for the page to be looked at again. If Google has also listed your site as unsafe, that has to be cleared through Search Console first. Don't leave it: the policy says Google gives at least 7 days' warning before it suspends an account.",
      links: [{ phrase: 'compromised sites policy', href: GOOGLE_COMPROMISED_SITES }],
    },
    {
      question: 'Can you clean my website instead?',
      answer:
        "No, we only build new ones. If your site is recent and there is a clean backup, cleaning is often the better choice, and we'll say so on the call. Your web host is the place to start.",
    },
    OWNERSHIP_FAQ,
  ];
}
