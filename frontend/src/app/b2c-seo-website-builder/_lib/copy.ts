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
 * The plugin's commands, each named once here, by the names the owner chose on 2026-12-11
 * (were :preview, :redesign and :new-site).
 */
export const COMMANDS = {
  preview: '/b2c-seo-website-builder:preview-rebuild-site',
  redesign: '/b2c-seo-website-builder:rebuild-site',
  newSite: '/b2c-seo-website-builder:build-new-site',
} as const;

/**
 * The command to start with: on its own it asks whether there is a site to improve, then its
 * address and whether to stop at a preview, or with no site goes to the new-site build
 * (commands/rebuild-site.md, "Neither"). The others skip those questions.
 */
export const START_RUN = COMMANDS.redesign;

/** The commands as a reader pastes them, with an example address and folder. */
export const PREVIEW_RUN = `${COMMANDS.preview} https://your-site.com`;
export const REDESIGN_RUN = `${COMMANDS.redesign} /path/to/preview-folder`;
export const NEW_SITE_RUN = COMMANDS.newSite;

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

/** The demo slot: a placeholder until the clip is recorded. The poster is the Kentia Pools after. */
export const DEMO = {
  id: 'demo',
  title: 'Watch a run, start to finish',
  placeholder: 'Demo clip to record: a run in the terminal, ending on the finished site',
  poster: {
    src: '/images/b2c-seo-website-builder/kentia-pools-after-desktop.webp',
    alt: 'Kentia Pools, a made-up business, as the plugin rebuilt its home page',
    width: 1200,
    height: 844,
  },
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
    alt: 'Animated scene: /b2c-seo-website-builder:rebuild-site is typed in a terminal and asks whether there is an existing website. The answer is an address, each step (capture, photos, reviews, plan, write, build, hand-over) reports done, and a browser beside it builds the preview of a made-up plumber’s home page section by section until the preview is ready.',
  },
  team: {
    src: `${SCENE_DIR}/03-team.svg`,
    alt: 'Animated scene: six agents, photos, reviews, plan, write, build and fact-check, each fill in their part of a site wireframe in turn: the photos, the five-star reviews word for word, the site map and redirects, the pages written from the business’s own words, the build at phone and desktop widths, and every claim tied back.',
  },
  photos: {
    src: `${SCENE_DIR}/09-photos.svg`,
    alt: 'Animated scene: a camera character looks at each of a made-up plumber’s old photos in turn, keeps the sharp team photo and a real job, skips the logo, a stock photo and a blurry one, and places the best as the new page’s hero photo.',
  },
  evidence: {
    src: `${SCENE_DIR}/10-evidence.svg`,
    alt: 'Animated scene: a page is built block by block, and as each block lands a citation tag from a stack of study cards pins to it: clear labels, a call button up top, real reviews, plain service names, hours and area, and contact on every page. Six blocks, six sources pinned.',
  },
} as const;

/*
 * commands/rebuild-site.md: with no address it asks the questions; the preview builds the main pages (the preview page cap, 10 by default) and
 * serves them on the person's machine; "Carry on from a preview" keeps the preview's work and fact-
 * checks every page. About 20 minutes is the owner's figure.
 */
export const STEPS = {
  id: 'install-and-run',
  title: 'How do you install and run it?',
  items: [
    { title: 'Install', text: 'One line in Claude Code.', command: INSTALL_COMMAND },
    {
      title: 'Start it',
      text: 'Run the one command. It asks whether you have a site to improve and takes you down the right path: a redesign from its address, or a new site from a few questions.',
      command: START_RUN,
    },
  ],
  shortcuts: {
    title: 'Know what you want? Skip the questions',
    items: [
      ['A preview of a site you have', PREVIEW_RUN],
      ['A new site, for a business with none', NEW_SITE_RUN],
      ['The rest of a preview, from its folder', REDESIGN_RUN],
    ],
  },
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
  title: 'How does it decide what to change?',
  paragraphs: [
    "Every one of the plugin's 104 checks cites its sources, 339 links in all. Half of the checks cite a page of Google's own, and the other sources include published split tests, local search research and usability studies. Each check is graded high, medium or low by the strength of its evidence.",
    'A grade is a label, not a promise. Many of the strongest studies were run on large sites, so the plan names the checks each page rests on, and you can look any choice up.',
  ],
  /** One check in full, word for word as `npm run checks -- h1-matches-title` prints it. */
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

export const ABOUT = {
  id: 'about',
  title: 'About b2c-seo-website-builder',
  text: "b2c-seo-website-builder is a free, open source Claude Code plugin for SEO website redesign. Give it a website's address and it captures the site, plans a new one and builds it on your computer as a Next.js, React, Tailwind and TypeScript project, with every SEO and UX change following a sourced check from a catalogue of 104. For a business with no site, it works as a website builder that starts from the owner's answers. It is not a website cloner: it keeps the business's content and facts and rebuilds the rest. It is made for service businesses first, MIT licensed, by FreeTheDesk, a web and SEO studio in Perth, Western Australia.",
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
 * Three made-up businesses, each a dated site and the plugin's redesign of it, as the plugin's README
 * shows them. The page shows Kentia Pools; the others stay listed for when it shows more.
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

/* The questions phrased the way people search them. */
export const FAQS: FaqItem[] = [
  {
    question: 'Will an AI website redesign rank better on Google?',
    answer:
      "Nobody can promise that, and the plugin doesn't. Each change follows a check with its sources and a grade for its evidence. Your Search Console figures, before and after, are how you'll know.",
  },
  {
    question: 'How long does a website redesign take with Claude Code?',
    answer:
      "A preview of a site's main pages takes about 20 minutes. Before the full build starts, it prints its own estimate of the tokens and time the rest will take.",
  },
  {
    question: 'Can Claude Code clone a website?',
    answer:
      'Not with this plugin. A cloner copies a site as it is, problems included. This keeps the content and the facts and changes the rest.',
  },
  {
    question: 'How do I update a Claude Code plugin?',
    answer:
      'Turn on auto-update for its marketplace in /plugin, or run /plugin marketplace update b2c-seo-website-builder, then /reload-plugins.',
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

/** The install band's start: the one command; the shortcuts under it are the steps' own. */
export const STARTS = {
  main: { name: 'Start here: it asks what you need', command: START_RUN },
} as const;

export const SUPPORT = {
  title: 'Found a bug?',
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
  title: 'What does the plugin believe?',
  items: [
    [
      'There are no SEO secrets.',
      "Google publishes its Search documentation, and SEO firms have published studies for years. Every one of the plugin's 104 checks cites its sources.",
    ],
    [
      'A website does two things.',
      'It gets the click from a search, then turns the click into a customer. Each page is built for both: a page per service in the words people search, and the call, the booking and the enquiry always in reach.',
    ],
    [
      'The fundamentals are enough.',
      "Most small businesses don't need clever keyword work. They need the basics of SEO and UX done well on every page, then their own Search Console and GA4 data to improve from.",
    ],
    [
      'In business, boring is better.',
      "The look only has to be professional. Every site is built from the same tested components, with the business's own words, photos and colours.",
    ],
    [
      'Look before you spend.',
      'It builds the main pages first and stops, with an estimate for the rest. You approve the preview before more tokens are spent.',
    ],
  ],
} as const;
