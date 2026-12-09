import type { FaqItem } from '@/types/FaqItem';

/*
 * The open-source plugin's page (owner, 2026-12-09). Every fact here was read from the plugin's own
 * repository on 2026-12-09 (README.md, ROADMAP.md, .claude-plugin/plugin.json, commands/, agents/,
 * hooks/, scripts/ and template/scripts/), not from memory: change a line only after checking the
 * plugin again. No prices, no client or prospect names, and no claim about results: the plugin
 * cannot back one, and its own README calls a grade a label, not a promise.
 */

export const REPO_URL = 'https://github.com/ethanbetts63/seo-website-redesign';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const CATALOGUE_URL = `${REPO_URL}/blob/main/references/catalogue.json`;
export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

/** The one-line install, as the plugin's README gives it. */
export const INSTALL_COMMAND =
  '/plugin install seo-website-redesign --marketplace ethanbetts63/seo-website-redesign';

/** The same install in two steps: the marketplace first, then the plugin from it. */
export const INSTALL_STEPS = [
  '/plugin marketplace add ethanbetts63/seo-website-redesign',
  '/plugin install seo-website-redesign@seo-website-redesign',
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

export const FEATURES = {
  title: 'A better site,',
  accentTitle: 'with the same facts',
  lead: 'It reads the site you give it, then builds a new version in a folder on your machine. It keeps the content and the facts, and changes what the evidence says should change.',
  items: [
    [
      'Same business, same facts',
      'Every claim about the business has to appear on the old site. Thin pages are filled with general explanation of the subject that promises nothing, and a fact check holds the line.',
    ],
    [
      'A reason for every change',
      'The plan names the checks each page follows, and each check lists the studies behind it and how strong the evidence is.',
    ],
    [
      'A real codebase',
      'The result is a Next.js, React, Tailwind and TypeScript project you can run locally, edit and host anywhere.',
    ],
    [
      'Any site you can open',
      'WordPress, Wix, Squarespace or hand-written HTML: if it opens in a browser, the plugin can read it.',
    ],
    [
      'A preview first',
      "Start with the main pages. The preview ends with an estimate of the full build's tokens and time, and the full build carries on from it.",
    ],
    [
      'A site for a business with none',
      'No website yet? A few questions, three local competitors that rank to learn from, then a preview and the full build.',
    ],
  ],
} as const;

export const EVIDENCE = {
  title: 'Every change,',
  accentTitle: 'with its sources',
  paragraphs: [
    "The checks come from a catalogue of 104 rules. Each lists its sources and is graded high, medium or low by the strength of the evidence: Google's own Search documentation, published split tests, local search research and usability studies.",
    "A grade is an honest label, not a promise. Many of the strongest studies were run on large sites, and a small site's results can differ, so the plan names the checks each page rests on and you decide what to keep.",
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

/** The stages a full build works through, in the README's order. */
export const STEPS = {
  title: 'Nine steps,',
  accentTitle: 'from address to site',
  lead: 'A preview and a full build work through the same steps. You run one command; Claude Code runs the scripts and hands each step to its own agent.',
  items: [
    [
      'Capture',
      "Lists every address on the site, saves each page's words, images and documents, and finds the logo.",
    ],
    [
      'Inventory',
      'Lists what the site does: its forms, booking systems, downloads, maps and contact details.',
    ],
    [
      'Plan',
      'Decides the pages, the addresses, the redirects and the look. A check fails a plan that loses a page or a job the old site did.',
    ],
    [
      'Foundation',
      "Writes what every page shares: the business's facts, the menu and footer, the colours and fonts.",
    ],
    ['Write', "Writes the pages from the business's own words, several writers at once."],
    [
      'Build and look',
      'Builds the site, runs the checks, then looks at every page on a phone and a desktop and fixes what it sees.',
    ],
    [
      'Fact check',
      "Ties every claim on the new site to the original's words, and fails any quote it cannot find.",
    ],
    [
      'Hand-over',
      'Tells you what the business must confirm, the decisions the plan made, what is not done, and the redirects for your host.',
    ],
    [
      'Legal pass, if you want one',
      "Offered at the end of a full build. Checks the pages against the rules of the business's own country and lists any concerns, each with its source.",
    ],
  ],
} as const;

/** The three ways in, with the command each starts from. */
export const STARTS = [
  {
    name: 'Preview',
    command: '/seo-website-redesign:preview https://example.com',
    body: "Start here. It builds the site's main pages, marks every other page as not built yet, and ends with an estimate for the rest.",
  },
  {
    name: 'Full build',
    command: '/seo-website-redesign:redesign /path/to/example-com',
    body: "Give it the preview's folder and it builds the rest, keeping the preview's work. Or give it an address to build the whole site in one go.",
  },
  {
    name: 'New site',
    command: '/seo-website-redesign:new-site',
    body: 'For a business with no website: a few questions, three local competitors to approve, then a preview and the full build.',
  },
] as const;

export const EXAMPLE = {
  title: 'What a build',
  accentTitle: 'looks like',
  paragraphs: [
    'Example Plumbing & Gas is a made-up business. The plugin ships with it so its component library can be built and looked at before you run it on a real site. This is its home page on a desktop and a phone, as the plugin builds it.',
    "A redesign keeps the same tested layout and replaces the example's words, photos and colours with the business's own. You look at the result the same way, at a local address on your own machine.",
  ],
  url: 'localhost:4400',
  desktop: {
    src: '/images/seo-website-redesign/example-home-desktop.webp',
    alt: 'The made-up Example Plumbing & Gas home page on a desktop: a heading, call and quote buttons, and a placeholder where a photo goes',
    width: 1440,
    height: 900,
  },
  phone: {
    src: '/images/seo-website-redesign/example-home-phone.webp',
    alt: 'The same home page on a phone, with call and quote buttons along the bottom',
    width: 780,
    height: 1688,
  },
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
  title: 'What it reads,',
  accentTitle: 'and where it goes',
  lead: 'The plugin runs on your own computer, and nothing is sent to freethedesk. This is everything it reaches for, and when.',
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
  notes: [
    [
      'Your token record stays with you',
      "A hook writes each of the plugin's agents' token counts, times and model to a file in the project folder, for the preview's estimate. It works from Claude Code's own records on your machine, and nothing it writes leaves it.",
    ],
    [
      'Your own Claude Code, your own account',
      "It works inside your Claude Code, so what Claude reads during a run, the captured pages included, goes to Anthropic as in any Claude Code session, under your own account and its terms. A run uses your plan's usage.",
    ],
  ],
} as const;

export const NOT = {
  title: 'What it',
  accentTitle: "isn't",
  items: [
    [
      'Not legal advice',
      "The legal pass raises concerns, each with the rule's exact words and a source, for you to look into. It never says a site complies with anything.",
    ],
    [
      'Not a publisher',
      "It doesn't put anything live. The result is a folder on your machine: its forms send nothing, every page is marked noindex, and hosting, the domain and the redirects stay with you.",
    ],
    [
      'Not a cloner',
      'A cloner copies a site as it is, problems included. This keeps the content and the facts and changes the rest. If you want an identical copy, use a cloner.',
    ],
    [
      'Not finished',
      "It's early. Every step is built, but it has been run on only a few sites, and the new-site mode and the legal pass not yet on a real business. It's for service businesses first; shops that sell online are on its roadmap.",
    ],
  ],
} as const;

export const FAQS: FaqItem[] = [
  {
    question: 'Is it really free?',
    answer:
      "Yes. The code is MIT licensed, and the references it reads, the catalogue of checks and the notes on each country's rules, are CC BY 4.0. It runs in your own Claude Code, so the only cost is the usage a run takes from your plan.",
  },
  {
    question: 'What do I need to run it?',
    answer: `${REQUIREMENTS}, all on the computer you run it from. Chrome is how the build step looks at each page on a phone and a desktop.`,
  },
  {
    question: 'How long does a redesign take, and how many tokens?',
    answer:
      "It depends on the size of the site, which is what the preview is for: it builds the main pages, then estimates the full build's tokens and time from what the preview itself used, so you can decide before going further.",
  },
  {
    question: 'Will the new site rank better?',
    answer:
      "Nobody can promise that, and the plugin doesn't. Each change follows a check with its sources and a grade for how strong the evidence is, and the plan says which checks each page rests on. Your Search Console figures, before and after, are how you'll know.",
  },
  {
    question: 'What kinds of business does it suit?',
    answer:
      'Service businesses first: trades, clinics, professional services and others that want a call, a booking or an enquiry. A business that sells products online needs a different kind of site, which is on the roadmap.',
  },
  {
    question: 'Can I edit the result and host it anywhere?',
    answer:
      'Yes. It is a Next.js, React, Tailwind and TypeScript project that builds to plain HTML files, so any static host can serve it. The hand-over lists the redirects your host needs for the old addresses.',
  },
  {
    question: 'Does freethedesk see my site or my data?',
    answer:
      'No. Nothing in the plugin sends anything to us. It reads the site you give it and writes everything into a folder on your computer. What Claude reads during a run goes through your own Claude Code and your Anthropic account, as in any session.',
  },
  {
    question: 'How do I update it?',
    answer:
      'A new version reaches you when its version number changes. Turn on auto-update for its marketplace in /plugin, or run /plugin marketplace update seo-website-redesign, then /reload-plugins.',
  },
  {
    question: 'Who makes it?',
    answer:
      'We are freethedesk, a web and SEO studio in Perth, Western Australia. It began as the pipeline we use to rebuild sites for local businesses, and we opened it up so anyone running Claude Code can use it.',
  },
];

export const SUPPORT = {
  title: 'Found a bug, or have an idea?',
  body: "Open an issue on GitHub: say what you ran, what you expected and what happened. For anything that isn't about the code, get in touch with us directly.",
} as const;
