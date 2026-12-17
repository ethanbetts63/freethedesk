import { SCENES } from '@/app/b2c-seo-website-builder/_lib/copy';
import type { FaqItem } from '@/types/FaqItem';

/*
 * /claude-developer-australia's words (owner, 2026-12-17): custom Claude workflows for Australian
 * businesses, Perth-based. The aim is workflows, not bare skills: instructions plus tools (MCP
 * connectors, a browser, files), a set result and checks, with a person approving the step that
 * matters. The facts are from redesigns/.notes/ideas/claude-workflow-development.md and
 * claude-developer-exemplars.md, read 17 Dec 2026; the connectors named were checked that day on
 * Anthropic's and Xero's own pages. No prices (the owner hasn't set them), no time savings and no
 * client results: nothing here can back one yet. "Claude" is Anthropic's mark: the page describes
 * our service and never implies a partnership.
 */

const SCENE_DIR = '/images/claude-developer';

/** A square scene, 1080 by 1080, drawn for this page's half-width column. */
function scene(name: string, alt: string) {
  return { src: `${SCENE_DIR}/${name}-square.svg`, alt, width: 1080, height: 1080 } as const;
}

export const CLAUDE_SCENES = {
  hero: scene(
    'workflow-hero',
    'Animated scene: an email, a PDF invoice, a spreadsheet row and a web portal go into a Claude workflow, which follows its instructions, uses its tools and runs its checks; out come a quote and a job card, ticked, and a draft bill that waits until a person approves it.',
  ),
  anatomy: scene(
    'workflow-anatomy',
    'Animated scene: a bare prompt gives back a plain chat answer; then the same instructions gain tools (email, accounts, spreadsheets and a browser, plugged in through MCP), fill in a report template and tick four checks before it is ready to send.',
  ),
  approve: scene(
    'approve',
    'Animated scene: a Claude workflow drafts a reply, which waits in an awaiting-your-OK tray until a person taps Approve; only then is it sent. Beside it, a Pay button stays locked: a person decides.',
  ),
  scorecard: scene(
    'scorecard',
    'Animated scene: a workflow is run on 20 past jobs and two fail; its instructions are fixed, it is run again, all 20 pass, and it is marked ready to hand over.',
  ),
  /** The plugin page's terminal scene, wide (1200 by 420): the owner's own plugin, running. */
  terminal: { ...SCENES.terminal, width: 1200, height: 420 },
} as const;

export const CALL_FORM = '#page-cta';

export const HERO = {
  titleLines: ['Claude developer Australia:'],
  accentTitle: 'custom Claude workflows',
  lead: 'We build Claude workflows for Australian businesses. Claude gets clear instructions, a connection to the apps you already use and a finished result to produce, and you approve the step that matters.',
  trustLine: 'Fixed price, written scope · Your Claude account · Perth-based, Australia-wide',
} as const;

export const ANATOMY = {
  id: 'what-is-a-claude-workflow',
  label: 'Claude workflows',
  title: 'What is a',
  accentTitle: 'Claude workflow?',
  description:
    'A prompt or a skill is a set of instructions: Claude still needs someone to feed it the work and check what comes back. A workflow adds the rest, so the job gets done the same way every time.',
  bullets: [
    'Instructions: how your business does the job, written down once.',
    'Tools: connectors to your apps, a browser and your files.',
    'A set result: the quote, entry or report, in your own template.',
    'Checks: it tests its own work, and you approve the step that matters.',
  ],
} as const;

export const CONNECTORS = {
  id: 'mcp-connectors',
  label: 'MCP connectors',
  title: 'MCP server development:',
  accentTitle: 'Claude, connected to your apps',
  description:
    'MCP, the Model Context Protocol, is how Claude connects to other apps. Many already have a Claude connector, so a workflow can work in the tools you use now. Where your system has none, or its connector can’t do what the job needs, we build a custom MCP server for it, with only the access the workflow needs. For a web portal with no connector, Claude can work in your Chrome browser while you watch.',
  apps: [
    'QuickBooks',
    'HubSpot',
    'PayPal',
    'Docusign',
    'Canva',
    'Google Workspace',
    'Microsoft 365',
    'Xero (read-only)',
  ],
  custom: 'Your system: a custom MCP server',
  sources: [
    { label: 'Anthropic', href: 'https://www.anthropic.com/news/claude-for-small-business' },
    { label: 'Xero', href: 'https://www.xero.com/ai-in-accounting/claude/' },
  ],
} as const;

/** The owner's own plugin: its facts are the plugin page's (b2c-seo-website-builder/_lib/copy.ts). */
export const EXAMPLE = {
  id: 'claude-plugin-example',
  label: 'A real Claude plugin',
  title: 'A real example:',
  accentTitle: 'our own Claude plugin',
  description:
    'We build for our own business first. b2c-seo-website-builder is our free, open-source Claude Code plugin. From one command, its 8 specialist agents capture a website, plan a better one, write it, build it and check it, with 104 checks behind their choices. A business workflow is the same craft: clear instructions, the right tools, a set result and checks at every step.',
  link: { label: 'See the plugin', href: '/b2c-seo-website-builder' },
} as const;

export const APPROVE = {
  id: 'approval',
  label: 'Human approval',
  title: 'You approve before',
  accentTitle: 'anything sends, posts or pays',
  description:
    'A workflow does the work up to the step that matters, then waits for you. The email is drafted, not sent. The bill is prepared, not paid. You read it, change it if you need to, and press go. We agree with you which steps need your OK and build those stops in, so nothing goes out in your name without it.',
} as const;

export const TESTED = {
  id: 'testing',
  label: 'Testing',
  title: 'Tested on your real work',
  accentTitle: 'before it’s handed over',
  description:
    'Before you rely on it, the workflow runs on your real past work: last month’s enquiries, invoices already entered, reports already written. Its results are checked against what you actually did. Where it gets one wrong, we fix it and run them all again, until it passes. The tests are handed over with it, so they can be run again when Claude or your apps change.',
} as const;

/**
 * Plainly stated and sourced; not legal advice. The facts and their sources are in
 * claude-workflow-development.md §1 (data) and §5 (risks and rules in Australia).
 */
export const DATA = {
  id: 'your-data',
  label: 'Your data',
  title: 'Your data,',
  accentTitle: 'under Australian rules',
  items: [
    {
      title: 'Built in your own Claude account',
      body: 'The workflow lives in your business’s Claude account, held with Anthropic in your name. We don’t resell Claude.',
    },
    {
      title: 'Not used for training on business plans',
      body: 'On Anthropic’s commercial plans (Team, Enterprise and the API), its commercial terms say it won’t train its models on your content.',
      source: {
        label: 'Anthropic Commercial Terms',
        href: 'https://www.anthropic.com/legal/commercial-terms',
      },
    },
    {
      title: 'Overseas disclosure',
      body: 'Claude’s data is handled overseas, in the US by default. If the Privacy Act covers your business, sending personal information to an overseas provider falls under Australian Privacy Principle 8. Most businesses under $3 million turnover are exempt, but health service providers are covered whatever their size.',
      source: {
        label: 'OAIC: AI products',
        href: 'https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products',
      },
    },
    {
      title: 'Automated decisions in your privacy policy',
      body: 'From 10 December 2026, a business the Privacy Act covers must say in its privacy policy when a computer program makes, or substantially helps make, decisions that could significantly affect people. Using someone else’s tool doesn’t move that duty.',
      source: {
        label: 'OAIC',
        href: 'https://www.oaic.gov.au/news/media-centre/new-ai-transparency-rule-gives-australians-greater-control-over-their-data',
      },
    },
    {
      title: 'Your business stays responsible',
      body: 'The ACCC says businesses are responsible for what their AI chatbots and agents do. That is why the steps that matter wait for a person.',
      source: {
        label: 'ACCC',
        href: 'https://www.accc.gov.au/media-release/think-and-check-before-letting-ai-shop-on-your-behalf',
      },
    },
  ],
  note: 'General information, not legal advice. If your business handles health or other sensitive information, get advice before automating it.',
} as const;

/** No figures: the owner hasn't set prices (2026-12-17). */
export const HOW_IT_WORKS = {
  id: 'how-it-works',
  label: 'How it works',
  title: 'How it works,',
  accentTitle: 'and how it’s priced',
  steps: [
    [
      'A free call',
      'Tell us the job. We’ll say honestly whether a workflow suits it, and what kind of workflow.',
    ],
    [
      'A written scope at a fixed price',
      'What it does, what it connects to, what it produces, where it stops for you, and the price, agreed before work starts.',
    ],
    [
      'Build and test',
      'Built in your Claude account and tested on your past work until it passes.',
    ],
    ['Hand over', 'We show your team how to run it, and hand over the workflow and its tests.'],
  ],
  note: 'The price is fixed in the scope. Your Claude plan is separate, and billed by Anthropic.',
} as const;

export const FAQ = {
  label: 'Claude developer questions',
  title: 'Claude developer Australia: common questions.',
  items: [
    {
      question: 'What does a Claude developer or Claude consultant do?',
      answer:
        'We turn a job your team does by hand into a Claude workflow: the instructions, the connections to your apps, the result it produces and the checks it runs. Then we test it on your past work and show your team how to use it.',
    },
    {
      question: 'What is the difference between a Claude skill and a workflow?',
      answer:
        'A skill is a set of written instructions Claude follows. A workflow adds tools, such as connectors to your apps, a browser and your files, a set result in your own template, and checks, with you approving the step that matters.',
    },
    {
      question: 'What is an MCP server, and do I need a custom one?',
      answer:
        'MCP is how Claude connects to other apps. Many apps already have a Claude connector, and then no custom server is needed. Where your system has none, or its connector can’t do what the job needs, we build a custom MCP server for it.',
    },
    {
      question: 'Which Claude plan do I need?',
      answer:
        'A paid plan, held by your business. Pro suits one person; Team lets the owner share a workflow with the whole team. We’ll tell you which on the call. The plan is billed by Anthropic, not by us.',
    },
    {
      question: 'Do I need to be technical?',
      answer:
        'No. You describe the job and show us some finished examples. We build it, and show you and your team how to run it.',
    },
    {
      question: 'Is my data used to train Claude?',
      answer:
        'On Anthropic’s commercial plans, Team, Enterprise and the API, its terms say it won’t train its models on your content. On a personal Pro plan, check the model training setting in Claude’s privacy settings.',
    },
    {
      question: 'Can a workflow use websites with no connector?',
      answer:
        'Often, yes. Claude can work in your Chrome browser while you watch, such as to look something up in a supplier or insurer portal. It stops for you at a login or a security check, and it isn’t used on sites whose terms ban bots.',
    },
    {
      question: 'What happens when Claude or my apps change?',
      answer:
        'The tests are handed over with the workflow, so it can be checked again after a change. If you’d like us to keep it working, that is set out in the scope.',
    },
    {
      question: 'Do you only work in Perth?',
      answer:
        'No. We are based in Perth and build Claude workflows for businesses across Australia, over video calls, and in person around Perth.',
    },
  ] satisfies FaqItem[],
} as const;

export const CALL = {
  title: 'Got a job Claude could do for you?',
} as const;
