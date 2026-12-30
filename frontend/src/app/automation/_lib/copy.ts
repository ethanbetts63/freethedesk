import type { FaqItem } from '@/types/FaqItem';

/** The hero's video. It names no price: discovery is worked out from the admin's hourly rate. */
export const AUTOMATION_VIDEO = {
  src: '/videos/freethedesk-automation.mp4',
  poster: '/images/automation/video-opening.png',
  posterAt: 2.5,
  alt: 'Your weekly admin, automated: less retyping, less chasing, faster replies. A list of this week’s admin has all five jobs ticked off automatically.',
  width: 1080,
  height: 1080,
} as const;

/** A square scene, 1080 by 1080, drawn for a half-width column. */
function scene(name: string, alt: string) {
  return { src: `/images/automation/${name}-square.svg`, alt, width: 1080, height: 1080 } as const;
}

export const AUTOMATION_SCENES = {
  identify: scene(
    'identify',
    'Animated scene: a scan passes over a working week and the jobs that repeat light up. Retyping leads, done five times a week, is checked against four signs (repeats often, follows rules, moves information, has a cost you can measure) and stamped Automate this first.',
  ),
  budget: scene(
    'budget',
    'Animated scene: three ideas measured against an example budget of $5,000. A whole new job system is too big, automated lead routing is the best value that fits, and birthday emails wait for later. The plan is lead routing, scoped to fit the budget.',
  ),
  connect: scene(
    'connect',
    'Animated scene: a customer sends a website enquiry at 9:14 pm. It is saved in the CRM, the right person is texted, a booking reminder is set and an invoice is drafted, each marked Automatic. Typed once; nobody copied anything.',
  ),
} as const;

export const AUTOMATION_FAQS: FaqItem[] = [
  {
    question: 'What counts as something worth automating?',
    answer:
      'Anything copied, chased or checked by hand every week—re-entering data between systems, manual status updates, or repeated follow-ups. Our guide to what to automate first goes through the usual candidates.',
    links: [{ phrase: 'what to automate first', href: '/what-to-automate-in-a-small-business' }],
  },

  {
    question: 'Will this replace the software we already use?',
    answer:
      'We start with the accounting, CRM, inventory or job-management systems you already run and add the missing workflow or integration. Sometimes, it makes sense to replace your subscriptions whilst we are going if the cost of developing the feature is less than what you pay for the subscription.',
  },

  {
    question: "How do we know it's actually working?",
    answer:
      'Every workflow launches with monitoring and documentation, so what it saves is measured, not assumed.',
  },

  {
    question: 'Can you automate work that needs judgement, like reading PDFs or drafting replies?',
    answer:
      'Yes. For messy inputs and judgement calls we build custom Claude workflows, with you approving the step that matters.',
    links: [{ phrase: 'custom Claude workflows', href: '/claude-developer-australia' }],
  },

  {
    question: 'Our team shares logins in a spreadsheet. Can you fix that too?',
    answer:
      'Yes, as a separate job. With our password manager set-up, we set up Bitwarden with you over video call and guide you as you move your logins in, so each person sees only what their job needs.',
    links: [{ phrase: 'password manager set-up', href: '/bitwarden-setup-for-business' }],
  },

  {
    question: 'How do we get started?',
    answer:
      "Describe the process in plain English—we'll help you work out whether it's worth automating before any development begins.",
  },
];
