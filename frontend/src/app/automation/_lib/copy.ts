import type { FaqItem } from '@/types/FaqItem';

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
    question: 'How do we get started?',
    answer:
      "Describe the process in plain English—we'll help you work out whether it's worth automating before any development begins.",
  },
];
