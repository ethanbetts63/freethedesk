import type { FaqItem } from '@/types/FaqItem';

/*
 * The open-source plugin's page, in the layout the owner agreed on 2026-12-11 (draft B, after
 * AgricIDaniel's tool pages). Every fact here was read from the plugin's own repository that day
 * (README.md, ROADMAP.md, commands/*.md, agents/*.md, template/docs/components.md,
 * references/catalogue.json), not from memory: change a line only after checking the plugin again.
 * The preview's "about 20 minutes" is the owner's figure. No prices, no client or prospect names,
 * and no claim about results: the plugin cannot back one, and its README calls a grade a label, not
 * a promise.
 */

export const REPO_URL = 'https://github.com/freethedesk/b2c-seo-website-builder';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const CATALOGUE_URL = `${REPO_URL}/blob/main/references/catalogue.json`;
export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

/**
 * The command to start with, renamed build-site on 2026-12-12 (was :rebuild-site, :redesign before
 * that): on its own it asks whether there is a site to improve, then its address and whether to stop
 * at a preview, or with no site goes to the new-site steps (commands/build-site.md, "Neither").
 * Claude also starts it when asked in plain words, such as the step's "redesign https://example.com".
 */
export const START_RUN = '/b2c-seo-website-builder:build-site';

/** The one-line install, as the plugin's README gives it. */
export const INSTALL_COMMAND =
  '/plugin install b2c-seo-website-builder --marketplace freethedesk/b2c-seo-website-builder';

/** The same install in two steps: the marketplace first, then the plugin from it. */
export const INSTALL_STEPS = [
  '/plugin marketplace add freethedesk/b2c-seo-website-builder',
  '/plugin install b2c-seo-website-builder@b2c-seo-website-builder',
] as const;

export const REQUIREMENTS = 'Claude Code 2.1.275 or later, Node.js 22 or later, and Google Chrome';

export const HERO = {
  titleLines: ['b2c-seo-website-builder:'],
  accentTitle: 'a free Claude Code plugin',
  lead: "Input any website's URL or business idea and Claude Code builds an SEO and UX optimized website. The same business and facts, rebuilt cohesively using tested components. Every change is backed by a cited study.",
  trustLine: 'Free and open source · MIT licence',
} as const;

/** The sticky panel beside the body: what the plugin is, what a run gives you first, then the install. */
export const PANEL = {
  eyebrow: 'Free Claude Code plugin',
  title: 'URL to local preview in ~20mins',
} as const;

/*
 * The animated scenes the owner chose on 2026-12-11 (redesigns/examples/scenes), each opening the
 * section it illustrates, as the plugin's README opens the same sections with them. SVGs served as
 * they are, so their CSS animation runs; the business in them is made up. The terminal's last step
 * reads "hand-over" here, not "fact-check": a preview has no fact check (README, "How a run works").
 */
const SCENE_DIR = '/images/b2c-seo-website-builder/scenes';

export const SCENES = {
  terminal: {
    src: `${SCENE_DIR}/05-terminal.svg`,
    alt: 'Animated scene: /b2c-seo-website-builder:build-site is typed in a terminal and asks whether there is an existing website. The answer is an address, each step (capture, photos, reviews, plan, write, build, hand-over) reports done, and a browser beside it builds the preview of a made-up plumber’s home page section by section until the preview is ready.',
  },
  team: {
    src: `${SCENE_DIR}/03-team.svg`,
    alt: 'Animated scene: six agents, photos, reviews, plan, write, build and fact-check, each fill in their part of a site wireframe in turn: the photos, the five-star reviews word for word, the site map and redirects, the pages written from the business’s own words, the build at phone and desktop widths, and every claim tied back.',
  },
  opener: {
    src: `${SCENE_DIR}/14b-opener-journey-ranked.svg`,
    height: 450,
    alt: 'Animated scene: a customer searches for a plumber, scrolls past five competitors to the old site’s vague result and leaves at its popup; after the rebuild, the new result is first and the visit ends in a call. Above them, Ranks badly turns to Ranks better and Converts badly to Converts effectively.',
  },
  evidence: {
    src: `${SCENE_DIR}/10-evidence.svg`,
    alt: 'Animated scene: a page is built block by block, and as each block lands a citation tag from a stack of study cards pins to it: clear labels, a call button up top, real reviews, plain service names, hours and area, and contact on every page. Six blocks, six sources pinned.',
  },
} as const;

/*
 * The plugin README's opener, word for word (owner, 2026-12-12): its 14b scene, the paragraph, the
 * six things it does on every page and the count line. The nav links and badges stay README-only.
 * A pair of backticks marks code, as in the README.
 */
export const OPENER = {
  id: 'what-it-does',
  title: 'What does this SEO website builder do?',
  paragraph:
    "b2c-seo-website-builder is a free Claude Code plugin. Input any website's URL or business idea and Claude Code builds an SEO and UX optimized website. The same business and facts, rebuilt cohesively using tested components. Every change is backed by a cited study.",
  listLead: 'It does what a good web designer and SEO would, on every page:',
  items: [
    [
      'Search.',
      'A page for each service, titled and headed in the words people search, with clean addresses, a working sitemap and business markup.',
    ],
    [
      'Customers.',
      "The call, booking or enquiry on a phone's first screen, short forms, clear buttons, prices where they can be shown, and real reviews linked to their source.",
    ],
    [
      'Phones and speed.',
      'Pages that fit a phone, with tap targets big enough for thumbs, images that load lazily, and Core Web Vitals checked.',
    ],
    [
      'Local search.',
      'The same name, address and phone everywhere, the service area set, and the street address on the site where customers can visit.',
    ],
    ['AI search.', 'AI crawlers allowed, facts AI tools can read correctly, and an `llms.txt`.'],
    [
      'Facts.',
      "Every claim on the new site tied back to the business's own words by the full build's fact check.",
    ],
  ],
  closing:
    'And much more. Its 8 specialist agents base their decisions on 104 checks that cite 339 sources.',
} as const;

/*
 * commands/build-site.md: with no address it asks the questions; the preview builds the main pages (the preview page cap, 10 by default) and
 * serves them on the person's machine; "Carry on from a preview" keeps the preview's work and fact-
 * checks every page. About 20 minutes is the owner's figure.
 */
export const STEPS = {
  id: 'install-and-run',
  title: 'How do you install the Claude Code plugin?',
  items: [
    { title: 'Install', text: 'One line in Claude Code.', command: INSTALL_COMMAND },
    {
      title: 'Start it',
      ask: 'redesign https://example.com',
      text: 'Or run the command directly. Without an address, it asks whether you have a site to improve and takes you down the right path: a redesign from its address, or a new site from a few questions.',
      command: START_RUN,
    },
  ],
} as const;

/* references/catalogue.json counted 2026-12-11; the preview's time is the owner's figure; LICENSE. */
export const STATS = {
  checked: { label: 'Checked 11 Dec 2026', dateTime: '2026-12-11' },
  items: [
    ['104', 'checks'],
    ['339', 'sources'],
    ['52', 'cite Google'],
    ['~20 min', 'preview'],
    ['Free', 'MIT licence'],
  ],
} as const;

/* references/catalogue.json, counted 2026-12-11: 104 checks, 339 source links, 52 checks citing a Google host. */
export const EVIDENCE = {
  id: 'sourced',
  title: 'What research backs each SEO and UX change?',
  paragraphs: [
    "Every one of the plugin's 104 checks cites its sources, 339 links in all. Half of the checks cite a page of Google's own, and the other sources include published split tests, local search research and usability studies. Each check is graded high, medium or low by the strength of its evidence.",
    'Grades describe the evidence, not your results. The plan names the checks behind each page, so any choice can be traced back to its source.',
  ],
} as const;

/**
 * The before and after's heading, the owner's words on 2026-12-11, and its lead. The disclosure is
 * the owner's on 2026-12-13, as the after's own banner gives it: Kentia Pools is an anonymised
 * version of a real business's website, rebuilt by the plugin, and its reviews are anonymised too.
 */
export const BEFORE_AFTER = {
  id: 'before-and-after',
  title: 'Want to click through a live website redesign?',
  lead: "Both sites are live: open the before and the after below and click around. Kentia Pools is an anonymised version of a real business's website. The after was built by the plugin directly from that site, and its reviews are anonymised too.",
} as const;

/** Where the examples are hosted: the after at `<slug>/`, the before at `<slug>-before/`. */
const PREVIEWS = 'https://previews.freethedesk.com.au';

export const SAMPLE_OUTPUT_URL = `${PREVIEWS}/kentia-pools/`;

function shots(slug: string, side: 'before' | 'after', name: string) {
  const path = side === 'before' ? `${slug}-before` : slug;
  return {
    href: `${PREVIEWS}/${path}/`,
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
 * Three example businesses (Kentia Pools an anonymised real one), each a dated site and the
 * plugin's redesign of it, as the plugin's README shows them. The page shows Kentia Pools; the others stay listed for when it shows more.
 */
export const EXAMPLES = {
  id: 'examples',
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

/*
 * The questions phrased the way people search them. The rankings and timing answers are the owner's
 * words (2026-12-11), the preview's 20 minutes and 12M tokens his figures; the rankings question
 * sits second-last (owner, 2026-12-12). The three after timing were checked
 * against the plugin that day: agents/plan.md ("Same addresses", "Nothing disappears"), the
 * redirects in Cloudflare's format and LAUNCH.md (README, "What you get"); agents/fact-check.md and
 * README's "How a run works" (the fact check is the full build's only, and a thin page's general
 * explanation is not a claim); template/docs/capture.md ("What a page's scripts draw": Squarespace,
 * Wix and Duda pages read in a hidden Chrome).
 */
export const FAQS: FaqItem[] = [
  {
    question: 'How long does a website redesign take with Claude Code?',
    answer:
      "Expect a preview to take about 20 minutes and around 12M tokens, mostly cache reads. The full build depends on the size of the site. When the preview stops, it estimates the full build's tokens and time from your site's page count and its own progress so far. Around 50 minutes is common.",
  },
  {
    question: 'Will redesigning my website lose my Google rankings?',
    answer:
      "It's built not to, though nobody can promise rankings. Pages keep their addresses, a check fails any plan that loses a page, and every address that changes gets a redirect to its new page, ready to set up at your host when the site goes live.",
  },
  {
    question: 'Will the AI make up facts about my business?',
    answer:
      "It's built not to. It writes from the business's own words, and the full build's fact check ties every claim on the new site back to the original. What it can't tie back is fixed or listed for the business to confirm. The preview has no fact check yet, and a thin page may get a general explanation of its subject, which promises nothing about the business.",
  },
  {
    question: 'Does it work on WordPress, Wix or Squarespace sites?',
    answer:
      "Yes. It captures any public site from its address, whatever it's built on. Where a builder like Wix or Squarespace draws parts of a page with scripts, the capture reads that page in a hidden Chrome, as a visitor sees it. The new site is a Next.js project of its own, not a theme for the old platform.",
  },
  {
    question: 'How do I update a Claude Code plugin?',
    answer:
      'Turn on auto-update for its marketplace in /plugin, or select the marketplace there and choose Update marketplace, then run /reload-plugins.',
  },
  {
    question: 'Will an AI website redesign rank better on Google?',
    answer:
      "Probably, but it can't be guaranteed. A lot goes into rankings beyond the website itself. The plugin makes the changes the evidence supports, each with its sources, and your Search Console figures before and after will tell you how much they helped.",
  },
  {
    question: 'Who makes b2c-seo-website-builder?',
    answer:
      'We are freethedesk, a web and SEO studio in Perth, Western Australia. It began as the pipeline we use to rebuild sites for local businesses, and we opened it up so anyone running Claude Code can use it.',
  },
];

export const INSTALL = {
  title: 'Install it,',
  accentTitle: 'then start a preview',
  lead: 'Run the one line in Claude Code, or add the marketplace first.',
} as const;

/** The install band's start: the one command. */
export const STARTS = {
  main: { name: 'Start here: it asks what you need', command: START_RUN },
} as const;

export const SUPPORT = {
  title: 'Found a bug in the plugin?',
  body: 'Open an issue on GitHub with what you ran and what happened. For anything else, get in touch.',
} as const;

/*
 * The five beliefs, the owner's philosophy (redesigns/.notes/plugin-philosophy.md), in words the
 * live page already checked against the plugin (agents/plan.md, agents/write.md,
 * template/docs/components.md, references/style.md, the catalogue). Other tools cite sources too,
 * so none says this one alone does.
 */
export const PRINCIPLES = {
  id: 'beliefs',
  title: 'What does the plugin believe about SEO and UX?',
  items: [
    [
      'There are no SEO secrets.',
      "What works is already public. Google's own Search documentation sets the rules, and published studies and split tests measure much of the rest: from SearchPilot, Semrush and Ahrefs on search, Nielsen Norman Group and Baymard on usability, and peer-reviewed papers. Each of the 104 checks links to its sources.",
    ],
    [
      'A website has two jobs.',
      'Get the click from a search, then turn it into a customer. Most small business sites manage one at best: a page Google never shows, or traffic that leaves without calling. The plugin uses numerous documented strategies so that every page is built for both.',
    ],
    [
      'The fundamentals are enough.',
      'Google wants sites that are clear and useful, and it has spent years getting better at telling the difference. Clear means a page for each service, in the words people search. Useful means the answer, the price and the phone number are easy to find.',
    ],
    [
      'In business, boring is better.',
      "A small to medium-sized business doesn't need a site that wins design awards. It needs a professional aesthetic that conveys trust and gets out of the way. The plugin customises a generic toolbox of options to fit the brand, text and images of the business.",
    ],
    [
      'Look before you spend.',
      "The plugin builds the main pages first, up to ten, and stops. That's your chance to click through, tell it what's wrong, and see a token and time estimate for the rest. Your changes go into the plan before the full build spends anything.",
    ],
  ],
} as const;
