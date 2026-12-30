import { buildOneOffOffer } from '@/lib/seo';
import type { FaqItem } from '@/types/FaqItem';
import type { Plan } from '@/lib/plans';

/*
 * The prices (owner, 2026-12-28). A one-off set-up fee in Australian dollars, for up
 * to 5 and up to 15 people; more than 15 is quoted. The cards, the answers and the schema's offers
 * all read these two numbers, so this is the only place to change them.
 */
const SET_UP_PRICES = { upTo5: 490, upTo15: 890 } as const;

/*
 * The Bitwarden pages every statement about the software comes from, read 2026-12-28. The product
 * now says "shared folders" for what it used to call collections.
 */
const PRICING = 'https://bitwarden.com/pricing/business/';
const PLANS = 'https://bitwarden.com/help/password-manager-plans/';
const COURSES = 'https://bitwarden.com/help/courses/';
const IMPORT_FORMATS = 'https://bitwarden.com/help/import-faqs/';
const FORGOT_PASSWORD = 'https://bitwarden.com/help/forgot-master-password/';
const DATA_REGIONS = 'https://bitwarden.com/help/server-geographies/';
const SECURITY_FAQS = 'https://bitwarden.com/help/security-faqs/';
const AUDITS = 'https://bitwarden.com/help/is-bitwarden-audited/';
/*
 * Read the same day and used without a link on the page:
 * - who sees what, and hidden passwords: https://bitwarden.com/help/shared-folder-permissions/
 *   and https://bitwarden.com/help/shared-folder-settings/
 * - the import, run by an owner or admin in the web app, encrypted on their own computer first:
 *   https://bitwarden.com/help/import-to-shared-vault/ (its spreadsheet layout, and what a
 *   spreadsheet can't carry: https://bitwarden.com/help/condition-bitwarden-import/)
 * - two-step login, compulsory only by an Enterprise policy, and the members list that shows who
 *   has it on: https://bitwarden.com/help/setup-two-step-login/, https://bitwarden.com/help/policies/,
 *   https://bitwarden.com/help/managing-users/; recovery codes:
 *   https://bitwarden.com/help/two-step-recovery-code/
 * - a leaver loses the shared folders, the items stay with the business, and a device may hold a
 *   read-only copy for a short time: https://bitwarden.com/help/remove-users/ and
 *   https://bitwarden.com/help/onboarding-and-succession/
 */

/** A square scene, 1080 by 1080, drawn for this page. */
function scene(name: string, alt: string) {
  return {
    src: `/images/bitwarden-setup-for-business/${name}-square.svg`,
    alt,
    width: 1080,
    height: 1080,
  } as const;
}

/**
 * The words of the Bitwarden set-up page (owner, 2026-12-28): software set-up and training for a
 * team's shared logins, over video call. Its searches are the ones Google completes in Australia:
 * "bitwarden for business", "bitwarden setup", "password manager for small business", "share
 * passwords with team", "bitwarden teams vs enterprise", "bitwarden pricing australia".
 *
 * What it must not say: that we are a Bitwarden partner or reseller, or certified (we are none of
 * them); that we have done this for clients before; that it makes a business secure, unhackable or
 * compliant; or how long it takes. The set-up is built so that we never see a password, so nothing
 * here may offer to hold a login or do the import for the client.
 *
 * The name follows Bitwarden's trademark guidelines
 * (https://github.com/bitwarden/server/blob/main/TRADEMARK_GUIDELINES.md): "®" at its first use,
 * plain text and no logo, never a possessive on the page, and the notice in `TRADEMARK_NOTICE`.
 */
export const HERO = {
  /* The heading is "Password manager set-up for small business, with Bitwarden®"; the page adds the "®", set small. */
  titleLines: ['Password manager set-up'],
  accentTitle: 'for small business, with Bitwarden',
  lead: 'Your team’s shared logins in one place, not in spreadsheets, texts and someone’s head. We set up the Bitwarden password manager with you over video call, guide you as you move your logins in, and show your staff how to use it.',
  trustLine: 'One-off price · You hold the keys · Perth-based, Australia-wide',
  scene: scene(
    'one-vault',
    'Animated scene: five logins sit in a spreadsheet, on a sticky note and in an old text. One by one they move into a single vault for a made-up plumber, sorted into Office, Field team and Owners folders. Then the spreadsheet is stamped Deleted.',
  ),
} as const;

export type SetUpCode = 'up_to_5' | 'up_to_15' | 'over_15';

const dollars = (amount: number) => `$${amount}`;

export const PACKAGES = {
  keyword: 'Bitwarden set-up',
  title: 'Password manager set-up packages',
  lead: 'One set-up fee, paid once. The Bitwarden subscription is separate: you pay Bitwarden directly, in your own account.',
  plans: [
    {
      code: 'up_to_5',
      name: 'Up to 5 people',
      price: dollars(SET_UP_PRICES.upTo5),
      cadence: 'one-off',
      summary: 'For a small team that shares its logins.',
      features: [
        'Your account and shared folders set up with you',
        'Who sees what, agreed and put in place',
        'Guidance while you move your logins in',
        'Two-step login turned on with each person',
        'Staff shown how to use it, over video call',
        'Written steps for when someone joins or leaves',
      ],
    },
    {
      code: 'up_to_15',
      name: 'Up to 15 people',
      price: dollars(SET_UP_PRICES.upTo15),
      cadence: 'one-off',
      summary: 'For a bigger team, with more roles to sort out.',
      features: [
        'Everything in the set-up for up to 5 people',
        'Shared folders for each part of the business',
        'Up to 15 people set up and shown how to use it',
      ],
    },
    {
      code: 'over_15',
      name: 'More than 15 people',
      price: 'Quoted',
      cadence: 'after a call',
      summary: 'For a larger team, or more than one location.',
      features: [
        'Everything in the smaller set-ups',
        'A plan for bringing your teams on in groups',
        'One set price in writing before any work starts',
      ],
    },
  ] satisfies Plan<SetUpCode>[],
} as const;

/** The two priced set-ups, for the page's Service node. */
export const SET_UP_OFFERS = [
  buildOneOffOffer({
    price: SET_UP_PRICES.upTo5,
    name: 'Password manager set-up, up to 5 people',
  }),
  buildOneOffOffer({
    price: SET_UP_PRICES.upTo15,
    name: 'Password manager set-up, up to 15 people',
  }),
].filter(Boolean) as object[];

/** The three sections with a scene beside the words. */
export const SECTIONS = [
  {
    id: 'who-sees-what',
    label: 'Shared logins',
    title: 'Password manager for small business:',
    accentTitle: 'who sees what',
    description:
      'Logins sit in shared folders, such as Office, Field team and Owners. Each person gets only the folders their job needs, and you choose whether they can view, edit or manage what’s inside. Passwords can be hidden from view too, but treat a hidden password as shared: someone who can use it can often still get at it.',
    scene: scene(
      'who-sees-what',
      'Animated scene: three people at a made-up plumber take turns. Jo, the owner, can manage all four shared folders. Sam, in the office, isn’t shown Banking. Alex, on the field team, sees only Suppliers and Vans and tools.',
    ),
  },
  {
    id: 'two-step-login',
    label: 'Two-step login',
    title: 'Two-step login,',
    accentTitle: 'turned on with each person',
    description:
      'Two-step login means a password alone isn’t enough: you also need a second step, such as a code from an app on your phone. We help each person turn it on, and show them the recovery code to keep somewhere safe in case they lose the phone. You can see in the members list who has it on. Making it compulsory needs the Enterprise plan.',
    scene: scene(
      'two-step-login',
      'Animated scene: someone types an email and a password, shown only as dots, and is stopped because they don’t have the phone. Then the right person’s phone shows a code, also only as dots, and they are logged in.',
    ),
  },
  {
    id: 'someone-leaves',
    label: 'Joiners and leavers',
    title: 'When someone joins or leaves,',
    accentTitle: 'you have the steps',
    description:
      'We leave you a short written list for each. When someone leaves, you remove them from the vault: they lose the shared folders, and the logins stay with the business. They may still remember or have copied a password, so the last step is to change the ones they used.',
    scene: scene(
      'someone-leaves',
      'Animated scene: Alex from the field team leaves. The link between Alex and the business vault is cut and the logins stay in it. Three steps are ticked off: remove them from the vault, give their folders to someone else, and change the passwords they used.',
    ),
  },
] as const;

export const HOW_IT_WORKS = {
  id: 'how-it-works',
  label: 'How it works',
  title: 'How it works,',
  accentTitle: 'without us seeing a password',
  steps: [
    [
      'A free call',
      'Tell us who’s on the team and which logins you share. Names only, never the passwords. If you don’t need us, we’ll say so.',
    ],
    [
      'You create the account',
      'You do it on your own screen while we guide you by video, so it’s yours from the start. Together we add the shared folders and decide who sees each one.',
    ],
    [
      'You move the logins in',
      'We send a blank spreadsheet in the right layout. With your screen sharing off, you fill it in and import it. You check the logins work, then delete that file and the old copies.',
    ],
    [
      'Your team joins',
      'Each person picks their own master password and turns on two-step login. We show them how to save, fill in and share a login, and hand you the written steps.',
    ],
  ],
} as const;

export const FAQ = {
  label: 'Common questions',
  title: 'Bitwarden for business: common questions.',
  items: [
    {
      question: 'How much does Bitwarden cost for a business in Australia?',
      answer: `The plans are listed in US dollars. On 28 December 2026, Teams was US$4 a user a month and Enterprise was US$6, before tax and billed yearly, so five people on Teams come to US$240 a year. You pay that to Bitwarden. Our set-up fee is separate and paid once: ${dollars(SET_UP_PRICES.upTo5)} for up to 5 people, ${dollars(SET_UP_PRICES.upTo15)} for up to 15, and quoted above that.`,
      links: [{ phrase: 'listed in US dollars', href: PRICING }],
    },
    {
      question: 'Is there a free password manager for a small business?',
      answer:
        'Yes, if there are only one or two of you. The free Bitwarden plan lets two people share logins in up to two shared folders. With three or more people sharing logins, you’d be looking at a paid plan.',
      links: [{ phrase: 'free Bitwarden plan', href: PLANS }],
    },
    {
      question: 'Bitwarden Teams vs Enterprise: which one do we need?',
      answer:
        'Teams has the basics for a small team: shared folders, roles and a record of activity. Choose Enterprise if you want to make two-step login compulsory, let an admin reset a forgotten master password, or have staff log in through your company’s existing sign-in system. You can compare them line by line before you decide.',
      links: [{ phrase: 'compare them line by line', href: PLANS }],
    },
    {
      question: 'How do I share passwords with my team?',
      answer:
        'Put each login in a shared folder and give people the folders they need. The login then turns up in their own Bitwarden app and browser, and when the password changes, everyone with that folder gets the new one. Nobody has to text it around.',
    },
    {
      question: 'Is it safe to keep passwords in an Excel spreadsheet?',
      answer:
        'It’s common, and it has real problems. Anyone who opens the file can read every login in it. Copies end up in emails and downloads. And when someone leaves, you can’t take back just their part. A password manager gives each person only the logins you share with them.',
    },
    {
      question: 'Can we import passwords from Chrome, LastPass or 1Password?',
      answer:
        'Yes. Bitwarden can import from those and many others, and from a spreadsheet in the right layout. You run the import, not us, because the file has every password in it in plain text. Attached files, and passkeys from most sources, have to be added again by hand. Delete the file once you’ve checked the logins work.',
      links: [{ phrase: 'many others', href: IMPORT_FORMATS }],
    },
    {
      question: 'What happens if someone forgets their Bitwarden master password?',
      answer:
        'Bitwarden can’t look it up or reset it. On the Enterprise plan, an owner or admin can reset it for staff enrolled in account recovery. On Teams, if a hint, a device that’s still logged in or an emergency contact doesn’t help, that person starts a new account and you invite them again. The logins in your shared folders stay with the business. Anything they kept in their private vault is lost.',
      links: [{ phrase: 'can’t look it up or reset it', href: FORGOT_PASSWORD }],
    },
    {
      question: 'Does Bitwarden store data in Australia?',
      answer:
        'Not in its own cloud. You choose the United States or the European Union when you create the account, and everyone on the team has to use the same one. Changing later means setting up a new account and moving everything across, so we settle it at the start. If a contract or a rule says where your data must be kept, check that first.',
      links: [{ phrase: 'the United States or the European Union', href: DATA_REGIONS }],
    },
    {
      question: 'Is Bitwarden safe to use?',
      answer:
        'No software is free of risk, and we’re not security consultants, so read what they publish and decide for yourself. Bitwarden says logins are encrypted, which means scrambled, on your own device before they’re sent, so its staff can’t read them. The code is open for anyone to inspect, and there is a list of its outside audits.',
      links: [
        { phrase: 'Bitwarden says', href: SECURITY_FAQS },
        { phrase: 'list of its outside audits', href: AUDITS },
      ],
    },
    {
      question: 'Can we set up Bitwarden ourselves?',
      answer:
        'Yes, and plenty of it is straightforward. The Bitwarden help centre and short courses are open to everyone. What we add is someone to work through it with you: sorting out who should see what, moving the old logins in cleanly, and showing the whole team how to use it.',
      links: [{ phrase: 'short courses', href: COURSES }],
    },
  ] satisfies FaqItem[],
} as const;

export const CALL = {
  title: 'Ready to get your logins in one place?',
  /** A checklist beside some windows: a picture no card in the related block repeats. */
  picture: '/images/guides/how-to-choose-a-web-designer-perth.webp',
} as const;

export const TRADEMARK_NOTICE =
  'FreeTheDesk is independent of Bitwarden: we aren’t a partner or a reseller. Bitwarden is a trademark or registered trademark of Bitwarden, Inc. in the United States and/or other countries.';
