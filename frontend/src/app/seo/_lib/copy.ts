import { SCOOTER_SHOP_GROWTH } from '@/lib/caseStudies';
import type { FaqItem } from '@/types/FaqItem';

import type { SeoPageCopy } from './pageCopy';
import type { SeoAuditPrices } from './plans';

/** The /seo page's words. */
export const SEO_COPY: SeoPageCopy = {
  hero: {
    titleLines: ['SEO audit Perth:', 'technical, local and'],
    accentTitle: 'AI search reports.',
    lead: "A written SEO report of your website: the searches you're losing, what to fix and what each fix is worth. For businesses in Perth and across Australia.",
  },
  packages: {
    keyword: 'SEO audit',
    title: 'SEO audit packages',
  },
  introduction: {
    title: 'What is in an',
    accentTitle: 'SEO audit?',
    body: "An SEO audit is a written report of your website: what Google and AI search see when they read it, the searches you're losing and to whom, and a ranked list of fixes with what each one is worth. Every recommendation starts in your own search data and ends with a measurement.",
  },
  analyse: {
    title: 'What an SEO audit checks:',
    accentTitle: 'technical, local and AI search',
    description:
      'Whether Google can reach and index every page, how fast the pages load on a phone, structured data, broken links and redirects, your Google Business Profile and reviews, and whether AI crawlers can read the site. Many sources go in; one ranked list of recommendations comes out.',
  },
  recommend: {
    title: 'SEO recommendations,',
    accentTitle: 'ranked by what each is worth',
    description:
      'Every recommendation says what to change, why the data points to it and how to do it. Written so you, or your IT person can quickly make the change.',
  },
  experiment: {
    title: 'Every change is',
    accentTitle: 'an SEO experiment',
    description:
      "Every recommendation you implement becomes an experiment. We track our decisions numerically. What earns is kept and built on; what doesn't is dropped.",
  },
  caseStudy: {
    study: 'scooter-shop',
    title: `SEO results for a Perth business: organic clicks up ${SCOOTER_SHOP_GROWTH.percent}%.`,
    body: `Scooter Shop is a Perth scooter dealership. Its website combines inventory, parts, purchasing and service journeys in one connected experience. Fast structured pages and search content aimed at what Perth riders search for grew its organic clicks ${SCOOTER_SHOP_GROWTH.percent}% in ${SCOOTER_SHOP_GROWTH.span}.`,
  },
  faqTitle: 'SEO audit Perth: common questions.',
  faqs: seoFaqs,
  callTitle: 'Ready to win more searches?',
};

function seoFaqs(prices: SeoAuditPrices): FaqItem[] {
  return [
    {
      question: 'How much does an SEO audit cost?',
      answer: `${prices.essentials}, ${prices.plus} or ${prices.complete}, paid once. The price depends on what we read: your site and searches; your Business Profile, reviews and visitors too; or all of that, your Google Ads and an audit for legal concerns. Our guide to what SEO costs in Perth sets the audits beside the monthly retainers and paid clicks Perth firms publish prices for.`,
      links: [{ phrase: 'what SEO costs in Perth', href: '/seo-cost-perth' }],
    },

    {
      question: 'Is there a money-back guarantee?',
      answer:
        "Yes. Make at least three of the report's ranking recommendations within 30 days and tell us the date they went live. We then compare your Google clicks, as your own Search Console counts them, for the next 90 days with the same 90 days a year earlier. If they aren't higher, ask and we refund the full price. It covers every audit; the SEO audit terms set it out in full.",
      links: [{ phrase: 'SEO audit terms', href: '/legal/seo-audit-terms' }],
    },

    {
      question: 'Can I do SEO myself?',
      answer:
        "Yes, and that's the idea. Every recommendation is written in plain English so you, your IT person or whatever platform you already use (GoDaddy, Wix, Squarespace and the rest) can make the change. If you'd rather we did it, each one can come with a fixed implementation price.",
    },

    {
      question: 'Is a free SEO audit worth anything?',
      answer:
        "A free audit is usually a tool's scan: a score, a list of warnings and a sales call. It can't tell you which searches you're losing or what a fix is worth, because it never reads your Search Console. Ours does, and every recommendation comes ranked by value. Read the sample report and judge for yourself.",
      links: [{ phrase: 'sample report', href: '/seo/sample-report' }],
    },

    {
      question: 'Do you offer ongoing SEO packages or services?',
      answer:
        "No retainers. Each audit is one written report, paid once. If you'd rather not make the changes yourself, any recommendation can come with a fixed implementation price.",
    },

    {
      question: "Why isn't my business showing up on Google?",
      answer:
        "Usually one of a few things: Google can't reach or add the page, it can't tell your site and your Business Profile are the same business, or the page doesn't answer what people are searching. Every audit checks for exactly these and ranks what to fix first. Our guide to why a business isn't showing up on Google covers each one.",
      links: [
        {
          phrase: "why a business isn't showing up on Google",
          href: '/business-not-showing-up-on-google',
        },
      ],
    },

    {
      question: 'Is SEO still worth it now AI answers questions?',
      answer:
        'Yes. AI answers are built from the same pages search ranks, and they cite the sites that are clear, fast and easy to read. Every audit checks whether AI crawlers can read your site and whether AI answers mention you. Our guide to showing up in AI search has the checklist, and our page on AI SEO for Perth businesses sets out what those tools need from your site.',
      links: [
        { phrase: 'showing up in AI search', href: '/how-to-show-up-in-ai-search' },
        { phrase: 'AI SEO for Perth businesses', href: '/ai-seo-perth' },
      ],
    },

    {
      question: 'What does each SEO audit include?',
      answer:
        "What each one reads. Essentials reads your site on a computer and a phone, its speed, the search results and the sites that outrank you, and your Search Console. Plus adds your Google Business Profile, your reviews and your rivals', and your website analytics. Complete adds your Google Ads account and an audit of your site for legal concerns under the Australian rules that apply to it.",
    },

    {
      question: 'Can you help with my Google Business Profile?',
      answer:
        'Yes. Our free Google Business Profile report checks your profile as your customers see it and lists what to change, the most important first: a more specific main category, a service for each job you do, hours that match your website or photos of your work. Each fix comes with why it matters and its source. The Plus audit reads your Business Profile as well.',
      links: [
        {
          phrase: 'free Google Business Profile report',
          href: '/google-business-profile-optimisation',
        },
      ],
    },

    {
      question: 'Does the audit cover technical SEO?',
      answer:
        'Yes. Every audit reads your site on a computer and a phone and checks whether Google can reach and index each page, how fast the pages load, structured data, broken links and redirects, and what Search Console reports about them. Each fault found becomes a recommendation, ranked beside the rest.',
    },

    {
      question: 'What access do you actually need?',
      answer:
        "Essentials needs only Google Search Console and a short brief about what you sell and where. Plus also needs your Google Business Profile and your website analytics. Complete adds your Google Ads account and, if you can share it, a count of the enquiries or sales that came in. Everything is read-only: we can't edit your site, your profile or your ads, and we don't install anything.",
    },

    {
      question: 'How long does an SEO audit take?',
      answer:
        'Usually the report is back within seven days of getting access. A larger site, or one with a lot of search traffic to read, can take longer, and we say so up front.',
    },

    {
      question: 'Should we keep paying for Google Ads?',
      answer:
        "Ads are useful while your rankings catch up, but every ad click is rented: it stops when the budget does. Each audit shows the searches you're closest to winning organically. If you're also paying for clicks on those searches, they're the first places to earn the click instead of buying it.",
    },

    {
      question: "Can I get an SEO audit if I'm not in Perth?",
      answer:
        "Yes. The audit is written from your site and your search data, so it's delivered the same way anywhere in Australia. We work primarily in Perth and have clients in cities across the country. Local results, Google Maps and the suburbs or regions you serve are part of every audit, wherever you are.",
    },
  ];
}
