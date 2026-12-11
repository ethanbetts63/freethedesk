import type { FaqItem } from '@/types/FaqItem';

/*
 * The open-source plugin's page (owner, 2026-12-09). Every fact here was read from the plugin's own
 * repository on 2026-12-09 (README.md, ROADMAP.md, .claude-plugin/plugin.json, commands/, agents/,
 * hooks/, scripts/ and template/scripts/), not from memory: change a line only after checking the
 * plugin again. No prices, no client or prospect names, and no claim about results: the plugin
 * cannot back one, and its own README calls a grade a label, not a promise.
 *
 * Laid out as a service page in the plugin's own pattern, and worded to carry the owner's philosophy
 * (owner, 2026-12-10; redesigns/.notes/plugin-philosophy.md): every rule sourced, a website as query
 * to click and click to customer, the fundamentals first, two ways in that both stop at a preview.
 * Each fact added that day was read from the plugin again; the file named is beside it.
 */

export const REPO_URL = 'https://github.com/freethedesk/b2c-seo-website-builder';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const CATALOGUE_URL = `${REPO_URL}/blob/main/references/catalogue.json`;
export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

/** The one-line install, as the plugin's README gives it. */
export const INSTALL_COMMAND =
  '/plugin install b2c-seo-website-builder --marketplace freethedesk/b2c-seo-website-builder';

/** The same install in two steps: the marketplace first, then the plugin from it. */
export const INSTALL_STEPS = [
  '/plugin marketplace add freethedesk/b2c-seo-website-builder',
  '/plugin install b2c-seo-website-builder@b2c-seo-website-builder',
] as const;

/**
 * What it needs, here and in the page's SoftwareApplication node, so the two agree. Claude Code's
 * version is the README's. Node 22 is read from the code, not the README: the screenshot and
 * capture scripts drive Chrome through Node's built-in WebSocket (template/scripts/chrome.mjs),
 * which Node turned on by default in version 22.
 */
export const REQUIREMENTS = 'Claude Code 2.1.275 or later, Node.js 22 or later, and Google Chrome';

export const HERO = {
  titleLines: ['SEO website redesign:'],
  accentTitle: 'a free Claude Code plugin',
  lead: "Give it a website's address and it rebuilds the site in React on your own computer: the same business, the same facts, and every SEO and UX change backed by a cited study.",
  trustLine: 'Free and open source · MIT licence · Runs on your computer',
} as const;

/** The body's opening, before its first heading. */
export const INTRO =
  'There are no SEO secrets. Google publishes its Search documentation, and SEO firms have published studies for years. This plugin builds on that public evidence, and cites it for every rule it follows.';

/** The panel beside the body, as a service page's call panel: three reassurances, then the install. */
export const PANEL = {
  title: 'Try it on a site',
  points: ['Free, MIT licence', 'Runs on your computer', 'Stops at a preview for you to approve'],
} as const;

/*
 * references/catalogue.json, counted 2026-12-10: 104 checks, every one with sources (339 links),
 * 52 of them citing a Google host (developers.google.com, support.google.com, research.google.com,
 * blog.google, web.dev). Other tools cite sources too, so nothing here says this one alone does.
 */
export const EVIDENCE = {
  id: 'sourced',
  title: "Every rule has a source. You don't need to trust us.",
  paragraphs: [
    "Every one of the plugin's 104 rules cites its sources, more than 300 links in all. Half of them cite a page of Google's own, and the other sources include published split tests, local search research and usability studies. Each rule is graded high, medium or low by the strength of its evidence.",
    'A grade is a label, not a promise. Many of the strongest studies were run on large sites, so the plan names the checks each page rests on, and you can look any choice up.',
  ],
  /** One check in full, word for word as `npm run checks -- h1-matches-title` prints it from the catalogue. */
  sample: {
    command: 'npm run checks -- h1-matches-title',
    output: [
      'h1-matches-title (high evidence, site)',
      '  One H1 that says what the page is, close to the title',
      '  Should: Each page has one visible, non-empty H1 naming what the page is, in mostly the same words as its title tag (the headline Google shows in results).',
      '  Why: Google rewrites a third or more of titles and often builds them from the H1; when the two agree, it keeps yours.',
      '  Measure: Search Console CTR on the changed pages; +4–12% clicks in split tests',
      '  Sources:',
      '    https://www.semrush.com/blog/seo-split-test-result-matching-the-h1-with-the-title-tag/',
      '    https://ahrefs.com/blog/title-tags-study/',
      '    https://zyppy.com/seo/google-title-rewrite-study/',
      '    https://developers.google.com/search/docs/appearance/title-link',
    ],
  },
} as const;

/*
 * agents/plan.md ("The service gap", "Pick the money pages", "The enquiry form", "The home page"),
 * agents/write.md rules 5, 6 and 8, template/docs/components.md ("On a phone", "Reviews"),
 * references/style.md ("a professional, modern site") and the catalogue's page-per-service,
 * keyword-in-headings, real-photos, trust-points and buttons-clear.
 */
export const TWO_THINGS = {
  id: 'two-things',
  title: 'A website does two things',
  lead: 'It gets the click from a search, then turns the click into a customer. The plugin builds for both.',
  items: [
    [
      'Query to click: SEO',
      'A page for each service, titled and headed in the words people search, with enough on it to be useful. Keywords worked in where they read naturally, never stuffed.',
    ],
    [
      'Click to customer: UX',
      "Plain words, and the next step always in reach: call and book on every page, and an enquiry form at the foot of every service page. Reviews and the business's own photos up front. The look only has to be professional.",
    ],
  ],
} as const;

/*
 * template/src/lib/business.ts (`live.searchConsole`, `live.analyticsId`) and template/docs/components.md
 * ("Measuring", "Preview or live"): the Search Console tag goes in once the site is live; with a GA4
 * ID every page loads Google's tag and sends call, email, booking, enquiry and other events. The
 * plugin reading that data back is still "later" on ROADMAP.md, so the words say the site measures,
 * not that the plugin improves it.
 */
export const FUNDAMENTALS = {
  id: 'fundamentals',
  title: 'The fundamentals first, then your own data',
  paragraphs: [
    "Most small businesses don't need clever keyword work. They need the basics of SEO and UX done well, on every page.",
    'The site is set up to measure from day one. Add your Search Console tag and your GA4 ID and it carries them: presses on call, email and booking, and every sent enquiry, reach GA4 as events. Then you can improve it from real data.',
  ],
} as const;

/*
 * agents/plan.md (a check fails a plan that loses a page or a job), template/docs/components.md
 * ("The host's redirects", "The going-live guide"), agents/fact-check.md, agents/legal.md.
 */
export const WHAT_YOU_GET = {
  id: 'what-you-get',
  title: 'What a build gives you',
  items: [
    'Every page and every job the old site did. A check fails a plan that loses one.',
    "A redirect for every old address, written in Cloudflare's format.",
    "A fact check that ties every claim on the new site to the business's own words.",
    'A Next.js, React, Tailwind and TypeScript project that builds to plain HTML, yours to edit.',
    'A going-live guide written for that site: Cloudflare, the domain, its email records and Search Console.',
    'If you want one, a legal pass that lists concerns with their sources. It is not legal advice.',
  ],
} as const;

/** The licence, the README's requirements, and what a run reaches for (checked 2026-12-09, below). */
export const FREE = {
  id: 'free',
  title: 'Free, and it runs on your computer',
  paragraphs: [
    'The code is MIT licensed, and the catalogue and the other references are CC BY 4.0. It runs in your own Claude Code, so the only cost is the usage a run takes from your plan. Nothing is sent to freethedesk.',
  ],
  more: 'Everything a run reaches for',
} as const;

/*
 * What it reaches for, checked against the code on 2026-12-09:
 * - the site: template/scripts/capture/ (fetch, and headless Chrome through scripts/chrome.mjs);
 * - competitors, profiles and reviews: commands/new-site.md step 3-4 and commands/redesign.md step 9,
 *   in a browser Claude Code can use (Claude in Chrome for the competitor searches);
 * - Openverse: template/scripts/stock.mjs, which no step runs yet (ROADMAP.md, "To decide");
 * - fonts: next/font/google in the template's layout, and template/scripts/wordmark.mjs with no logo;
 * - the legal pass: agents/legal.md (WebSearch, WebFetch) and template/scripts/legal-source.mjs;
 * - the token record: hooks/hooks.json and scripts/agent-usage.mjs, which append to the project's
 *   run-agents.jsonl. It reads an agent's opening prompt only to find the project folder.
 * No script names a FreeTheDesk address.
 */
export const PRIVACY = {
  fetches: [
    [
      'The site you are redesigning',
      'Its pages, images and documents, read by scripts on your machine. A hidden copy of Chrome also opens its pages, apart from groups such as posts, to read what their own scripts draw.',
    ],
    [
      'Local competitors, in new-site mode',
      'Google searches in your own Chrome, through Claude in Chrome, to find three businesses that rank for what you do. Their sites are then read, up to 40 pages each, for structure only: which pages they have and what each covers, never their words, claims or photos.',
    ],
    [
      "The business's own profiles",
      "If Claude Code can use a browser, the business's Google Business Profile for its rating and newest reviews, and in new-site mode its social pages. Reviews are skipped for regulated health businesses.",
    ],
    [
      'An open image library, on trial',
      'The toolkit can search Openverse for CC0 and public-domain photos, anonymously, with no account. No step runs it on its own yet.',
    ],
    [
      'Packages and fonts',
      'Software packages from npm when a project starts, and fonts from Google Fonts when the site is built. The finished site serves its fonts itself.',
    ],
    [
      'Laws and regulators, in the legal pass',
      "Only if you say yes to it: official legislation registers and regulators' guidance in the business's country, each saved as a dated copy. It searches the web to find them, and quotes only official sources.",
    ],
  ],
  /** What Claude reads goes through the person's own account: in any Claude Code session. */
  claude:
    'What Claude reads during a run, the captured pages included, goes to Anthropic under your own account, as in any Claude Code session.',
} as const;

/*
 * commands/preview.md (steps 1-11: it ends with the estimate and the offer to carry on),
 * commands/new-site.md (step 8: "Ask them to approve it or say what to change"), commands/redesign.md
 * ("Carry on from a preview": the estimate again once the groups are chosen; the log at the finish).
 */
export const FLOWS = {
  title: 'Two ways in.',
  accentTitle: 'Both stop at a preview.',
  lead: 'Start from a site you have, or from nothing. Either way it builds the main pages first and stops, so you can look before more tokens are spent.',
  ways: [
    {
      name: 'Upgrade a site',
      command: '/b2c-seo-website-builder:preview https://your-site.com',
      steps: [
        'Reads the site and builds its main pages.',
        'Stops with the preview and an estimate for the rest.',
        "The redesign command builds the rest, keeping the preview's work.",
      ],
    },
    {
      name: 'Build from scratch',
      command: '/b2c-seo-website-builder:new-site',
      steps: [
        'Asks a few questions and finds three local competitors that rank, for you to approve.',
        'Stops with the preview, for you to approve or change.',
        'The full build carries on from it.',
      ],
    },
  ],
  estimate:
    "The preview ends with an estimate of the full build's tokens and time, from what the preview itself used. The full build revises it once the groups of pages to build are chosen, and at the end shows what it used beside the estimate.",
} as const;

/**
 * The live demo, a made-up landscaping business, once it is published at
 * https://previews.freethedesk.com.au/<slug>/. Empty until then, and the example section shows
 * the template's own example alone.
 */
export const DEMO_URL = 'https://previews.freethedesk.com.au/quenda-landscapes/';

export const EXAMPLE = {
  title: 'Professional,',
  accentTitle: 'not flashy',
  paragraphs: [
    'Example Plumbing & Gas is a made-up business that ships with the plugin. This is its home page as the plugin builds it, on a desktop and a phone.',
    "A redesign keeps this tested layout and puts in the business's own words, photos and colours.",
  ],
  url: 'localhost:4400',
  /** Shown with its link only once DEMO_URL is set. */
  demo: {
    label: 'Click through a live demo',
    note: 'A made-up landscaping business, built with the plugin.',
  },
  desktop: {
    src: '/images/b2c-seo-website-builder/example-home-desktop.webp',
    alt: 'The made-up Example Plumbing & Gas home page on a desktop: a heading, call and quote buttons, and a placeholder where a photo goes',
    width: 1440,
    height: 900,
  },
  phone: {
    src: '/images/b2c-seo-website-builder/example-home-phone.webp',
    alt: 'The same home page on a phone, with call and quote buttons along the bottom',
    width: 780,
    height: 1688,
  },
} as const;

/** Where the examples are hosted: the after at `<slug>/`, the before at `<slug>-before/`. */
const PREVIEWS = 'https://previews.freethedesk.com.au';

/** One example's side, as the page shows it: the home page on a desktop and a phone. */
function shots(slug: string, side: 'before' | 'after', name: string) {
  const path = side === 'before' ? `${slug}-before` : slug;
  return {
    href: `${PREVIEWS}/${path}/`,
    /** The befores are not live yet (owner, 2026-12-11): no link to them until they are. */
    linked: side === 'after',
    url: `previews.freethedesk.com.au/${path}`,
    desktop: {
      src: `/images/b2c-seo-website-builder/${slug}-${side}-desktop.webp`,
      alt: `${name}'s home page ${side === 'before' ? 'before the redesign' : 'as the plugin rebuilt it'}, on a desktop`,
      width: 1200,
      height: 844,
    },
    phone: {
      src: `/images/b2c-seo-website-builder/${slug}-${side}-phone.webp`,
      alt: 'The same home page on a phone',
      width: 780,
      height: 1688,
    },
  } as const;
}

/*
 * Three made-up businesses, each a dated site and the plugin's redesign of it, as the plugin's
 * README shows them (its "See it in action"). What each before has wrong is read from the before's
 * own notes (redesigns/examples/<name>-before/README.md); what each after does, from its home page.
 */
export const EXAMPLES = {
  id: 'examples',
  title: 'Three old sites,',
  accentTitle: 'redesigned',
  lead: "Three made-up businesses, each with a dated website of the kind the plugin is for. The before is the old site; the after is the plugin's redesign of it: the same business, the same facts.",
  items: [
    {
      name: 'Gaffer Locksmiths',
      before:
        'Hand-coded pages, key facts baked into images, a wall of text beside a sidebar form, and a phone layout that runs off the side.',
      after:
        'What it does and where in the headline, the call and the enquiry first, and the police licence beside the photo.',
      shots: {
        before: shots('gaffer-locksmiths', 'before', 'Gaffer Locksmiths'),
        after: shots('gaffer-locksmiths', 'after', 'Gaffer Locksmiths'),
      },
    },
    {
      name: 'Rushwater Trees and Stumps',
      before:
        'A bought WordPress theme with 25 stylesheets, text over a busy photo, a mega menu of about 40 tree species, and service cards that stay blank until the visitor moves the mouse.',
      after:
        'The services and the area in the headline, a call and a quote button, and the photo left to speak for itself.',
      shots: {
        before: shots('rushwater-trees-and-stumps', 'before', 'Rushwater Trees and Stumps'),
        after: shots('rushwater-trees-and-stumps', 'after', 'Rushwater Trees and Stumps'),
      },
    },
    {
      name: 'Kentia Pools',
      before:
        "A slogan for a headline on every page, a shop's 'Log in' and 'Cart is empty' in a pool builder's header, and no phone layout at all.",
      after:
        'What it builds and where in the headline, a quote and a call button, and a layout made for a phone.',
      shots: {
        before: shots('kentia-pools', 'before', 'Kentia Pools'),
        after: shots('kentia-pools', 'after', 'Kentia Pools'),
      },
    },
  ],
} as const;

/* Three to five questions, as the plugin's service pages have: the ones the body doesn't answer. */
export const FAQS: FaqItem[] = [
  {
    question: 'Will the new site rank better?',
    answer:
      "Nobody can promise that, and the plugin doesn't. Each change follows a check with its sources and a grade for its evidence. Your Search Console figures, before and after, are how you'll know.",
  },
  {
    question: 'Is it finished?',
    answer:
      "No, it's early. Every step is built, but it has been run on only a few sites, and the new-site mode and the legal pass not yet on a real business. It's for service businesses first; shops that sell online are on its roadmap.",
  },
  {
    question: 'Is it a website cloner?',
    answer:
      'No. A cloner copies a site as it is, problems included. This keeps the content and the facts and changes the rest.',
  },
  {
    question: 'How do I update it?',
    answer:
      'Turn on auto-update for its marketplace in /plugin, or run /plugin marketplace update b2c-seo-website-builder, then /reload-plugins.',
  },
  {
    question: 'Who makes it?',
    answer:
      'We are freethedesk, a web and SEO studio in Perth, Western Australia. It began as the pipeline we use to rebuild sites for local businesses, and we opened it up so anyone running Claude Code can use it.',
  },
];

/** The closing band: the install, as a service page closes on its enquiry form. */
export const INSTALL = {
  title: 'Install it,',
  accentTitle: 'then start a preview',
  lead: 'Run the one line in Claude Code, or add the marketplace first.',
} as const;

/** The three commands to start from, as the README gives them. */
export const STARTS = [
  { name: 'Upgrade a site', command: '/b2c-seo-website-builder:preview https://your-site.com' },
  { name: 'Build from scratch', command: '/b2c-seo-website-builder:new-site' },
  {
    name: 'Build the rest of a preview',
    command: '/b2c-seo-website-builder:redesign /path/to/preview',
  },
] as const;

export const SUPPORT = {
  title: 'Found a bug?',
  body: 'Open an issue on GitHub with what you ran and what happened. For anything else, get in touch.',
} as const;
