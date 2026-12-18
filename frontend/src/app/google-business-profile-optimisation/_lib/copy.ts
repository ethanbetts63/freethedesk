import type { FaqItem } from '@/types/FaqItem';

/*
 * Every word on the Business Profile page. Since 2026-12-17 (owner) the page leads with a free
 * report: the business sends its website or profile link, and gets back the issues on its profile,
 * why each matters and the fix, each linked to its source. The paid job stays, lower down, for those
 * who would rather we made the changes. Customers need the sources, not the tooling, so no tool is
 * named. No ranking promise, no "best", and no mention of reviews (owner, 2026-12-17). Headings
 * still carry the searches the page has had impressions for: local SEO Perth, Google Business
 * Profile, Google My Business and Google Maps (_docs/gbp-page-research.md).
 */

const SCENE_DIR = '/images/google-business-profile';

/** A square scene, 1080 by 1080, drawn for a half-width column. */
function scene(name: string, alt: string) {
  return { src: `${SCENE_DIR}/${name}-square.svg`, alt, width: 1080, height: 1080 } as const;
}

export const GBP_SCENES = {
  hero: scene(
    'hero',
    'Animated scene: a made-up Business Profile is read as a customer sees it. Three issues are found: a category that is too broad, hours that differ from the website and a Book online button that opens the home page. A free report slides up listing each fix with the issue, why it matters, the fix and a source link.',
  ),
  fix: scene(
    'fix',
    'Animated scene: one item from the report. The issue: the main category is Contractor. Why it matters: Google says the categories you select affect your local ranking on Google. The fix: change it to Plumber, with a Copy button, and where in the profile to change it. The source: Google Business Profile Help, linked.',
  ),
  sources: scene(
    'sources',
    'Animated scene: three fixes, each with a source beside it. One opens Google’s help page, Tips to improve your local ranking on Google, with its sentence highlighted: businesses with complete and accurate info are more likely to show up in local search results. Another opens Whitespark’s study of 1.8 million listings: a specific main category made the top 10 12.5% of the time, a generic one 9.2%.',
  ),
  checklist: scene(
    'checklist',
    'Animated scene: a profile checklist of six parts (main category, services and prices, hours that match the website, the Book online link, service areas and photos of the work), each ticked off in turn while a counter goes from 0 to 6 fixed.',
  ),
} as const;

/**
 * The page's video, once there is one: a path under /public, such as
 * '/videos/google-business-profile.mp4'. Empty, the slot renders nothing.
 */
export const GBP_VIDEO_SRC = '';

export const CALL_FORM_ID = 'page-cta';
export const CALL_FORM = `#${CALL_FORM_ID}`;

export const GBP_COPY = {
  hero: {
    titleLines: ['Local SEO Perth:'],
    accentTitle: 'a free Google Business Profile report',
    lead: 'Send us your website or your Google Business Profile. We check the profile against Google’s own guidance and published research, then give you what to fix: each issue, why it matters and the fix, in plain English.',
    trustLine: 'Free, nothing owed · A source for every fix · Perth-based',
  },
  introduction: {
    eyebrow: 'How Business Profile optimisation works',
    title: 'What is Google Business Profile',
    accentTitle: 'optimisation?',
    body: 'Your Business Profile is the panel and map pin people see when they search for you, or for what you sell nearby. Google says it ranks local results on relevance, distance and prominence. Nobody can change how far a searcher is from you. A complete, accurate profile is the part you can control, and many of the fixes are small.',
  },
  sections: [
    {
      id: 'report',
      label: 'Google Business Profile audit',
      title: 'Google Business Profile audit:',
      accentTitle: 'the issue, why it matters, the fix',
      description:
        'The report lists only what needs doing, the most important first. Each item is written for the business owner, not for an SEO specialist, with text to copy and paste where it helps, such as a category name or a business description.',
      bullets: [
        'The issue: what we found on your profile.',
        'Why it matters: in Google’s own words, or a study’s.',
        'The fix: the steps, and the text to paste.',
        'Where: the place in your profile to change it.',
      ],
      link: { label: 'Get my free report', href: CALL_FORM },
      scene: 'fix',
    },
    {
      id: 'sourced',
      label: 'Local SEO advice',
      title: 'Local SEO advice',
      accentTitle: 'with a source for every fix',
      description:
        'A lot of SEO advice comes down to “trust us”. You don’t have to. Every recommendation in the report links to where it comes from: Google’s own Business Profile guidelines and help pages, or published research such as Whitespark’s study of 1.8 million listings. Read the source before you change anything.',
      bullets: [],
      link: { label: 'See the sources we use', href: '#sources' },
      scene: 'sources',
    },
    {
      id: 'small-fixes',
      label: 'Google Maps optimisation',
      title: 'Google Maps optimisation:',
      accentTitle: 'small changes you can make yourself',
      description:
        'Many fixes are edits in your own profile: a more specific main category, a service for each job you do, hours that match your website, a Book online button that opens your booking page, the suburbs you travel to and photos of your work. Stuck on a step? Ask, and we’ll walk you through it.',
      bullets: [],
      link: { label: 'Ask for your report', href: CALL_FORM },
      scene: 'checklist',
    },
  ],
  howItWorks: {
    id: 'how-it-works',
    label: 'How the free report works',
    title: 'Your free report,',
    accentTitle: 'step by step',
    steps: [
      [
        'Send your link',
        'Your website or your Google Business Profile, in the form at the foot of this page.',
      ],
      [
        'We check your profile',
        'As your customers see it, against Google’s guidance and published research. We don’t need your login or any access.',
      ],
      [
        'You get your report',
        'The issues we found, why each one matters and the fix, each with its source.',
      ],
      ['Ask us anything', 'Not sure about a change? We’ll walk you through it.'],
    ],
    note: 'The report is free and nothing is owed. If you’d rather we made the changes for you, that is the paid job below; you don’t need it to use the report.',
  },
  sources: {
    id: 'sources',
    label: 'Our sources',
    title: 'Where the advice',
    accentTitle: 'comes from',
    note: 'The main pages and studies behind the report’s fixes. Each fix in your report links to the one it rests on. Checked 17 December 2026.',
    groups: [
      {
        title: 'Google’s own guidance',
        items: [
          {
            label: 'Guidelines for representing your business on Google',
            href: 'https://support.google.com/business/answer/3038177',
            body: 'The rules every profile follows: its name, address, service area and links.',
          },
          {
            label: 'Tips to improve your local ranking on Google',
            href: 'https://support.google.com/business/answer/7091',
            body: 'Relevance, distance and prominence, and why complete, accurate details matter.',
          },
          {
            label: 'Manage your business category',
            href: 'https://support.google.com/business/answer/7249669',
            body: 'Choosing the most specific category: “Nail salon”, not “Salon”.',
          },
          {
            label: 'Manage your service areas for service-area & hybrid businesses',
            href: 'https://support.google.com/business/answer/9157481',
            body: 'Up to 20 service areas, as specific as possible.',
          },
          {
            label: 'Resolve duplicate profiles & ownership issues',
            href: 'https://support.google.com/business/answer/12756178',
            body: 'Why a duplicate profile can hide a business, and how to resolve it.',
          },
        ],
      },
      {
        title: 'Published research',
        items: [
          {
            label:
              'Whitespark: Precision Google Business Profile Category Optimization from Analyzing 1.8M Listings',
            href: 'https://whitespark.ca/research/study-precision-google-business-profile-category-optimization-from-analyzing-1-8m-listings/',
            body: 'A specific main category made the top 10 more often than a generic one.',
          },
          {
            label: 'Whitespark: Local Search Ranking Factors',
            href: 'https://whitespark.ca/local-search-ranking-factors/',
            body: 'A yearly survey of local search specialists, scoring 187 factors.',
          },
          {
            label:
              'Sterling Sky: Does the Service Area in Your Google Business Profile Impact Ranking?',
            href: 'https://www.sterlingsky.ca/does-the-service-area-in-google-my-business-impact-ranking/',
            body: 'Tests showing service areas tell customers where you work rather than move rank.',
          },
        ],
      },
    ],
  },
  packages: {
    keyword: 'Local SEO',
    title: 'Google Business Profile optimisation package',
    lead: 'Optional. If you’d rather we made the changes, it is one job, paid once.',
  },
  faq: {
    label: 'Local SEO questions',
    title: 'Free Google Business Profile report: common questions.',
  },
  call: {
    title: 'Get your free Business Profile report',
    picture: '/images/pages/google-business-profile-optimisation.webp',
  },
} as const;

export type GbpSceneName = keyof typeof GBP_SCENES;

/** Built per request, so the cost answer quotes the price the admin has set. */
export function gbpFaqs(price: string): FaqItem[] {
  return [
    {
      question: 'Is the Google Business Profile report really free?',
      answer:
        'Yes. The report is free and nothing is owed. You don’t have to buy anything afterwards.',
    },
    {
      question: 'What do you need from me?',
      answer:
        'Your website or your Google Business Profile link, and an email or phone number so we can reach you. We don’t need your login or manager access: we read your profile as your customers see it.',
    },
    {
      question: 'Is the report technical?',
      answer:
        'No. Each item says the issue, why it matters and the fix in plain English, with text to copy and paste where it helps.',
    },
    {
      question: 'Where do the recommendations come from?',
      answer:
        'Google’s own Business Profile guidelines and help pages, and published research. Each fix links to its source, and the main ones are listed on this page.',
      links: [{ phrase: 'listed on this page', href: '#sources' }],
    },
    {
      question: 'Will you help me make the changes?',
      answer: 'Yes. If a step isn’t clear, ask and we’ll walk you through it.',
    },
    {
      question: 'Will this get me into the top three on Google Maps?',
      answer:
        'No one can promise that. Google ranks local results on relevance, distance and prominence, and nobody can change distance. A complete, accurate profile is the part you can control.',
    },
    {
      question: 'How much does it cost if you make the changes?',
      answer: `${price}, paid once, with no subscription. It is optional: the report tells you what to change so you can do it yourself. Perth agencies that publish prices charge from $500 a month to manage a profile or run local SEO.`,
    },
    {
      question: 'Is this the same as Google My Business?',
      answer:
        'Yes. Google renamed Google My Business to Google Business Profile in 2021. GMB and Google Maps optimisation mean the same job.',
    },
    {
      question: 'Is Business Profile optimisation the same as local SEO?',
      answer:
        'It is the biggest part. Local SEO covers your profile and your website. The report covers your profile and whether your website agrees with it; for the website itself, an SEO audit says what to change.',
      links: [{ phrase: 'SEO audit', href: '/seo' }],
    },
    {
      question: 'Should I add keywords to my business name?',
      answer:
        'No. Google’s guidelines say your profile’s name should match the name you use on your storefront, website and stationery, and Google can suspend a profile with keywords added to its name.',
    },
    {
      question: 'My profile has a duplicate, or is suspended. Can the report help?',
      answer:
        'The report looks for other listings of your business and gives Google’s own steps to merge or remove them. A suspension needs an appeal to Google with proof of the business; tell us and we’ll say plainly if we can help.',
    },
    {
      question: "I don't have a shopfront. Can I still have a profile?",
      answer:
        'Yes. A service-area business hides its address and lists the suburbs it travels to, up to 20 of them.',
    },
    {
      question: 'Do I need a website?',
      answer:
        'No. Send your profile link and we’ll check the profile on its own. A website gives it somewhere to send people; see our website packages.',
      links: [{ phrase: 'website packages', href: '/website-development' }],
    },
  ];
}
