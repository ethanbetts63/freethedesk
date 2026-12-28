'use client';

import { PackagesSection } from '@/components/marketing/Packages';
import { scrollToId } from '@/lib/scrollToId';

import { PACKAGES, type SetUpCode } from '../_lib/copy';

const CALL_FORM_ID = 'page-cta';

/**
 * The set-up prices. As on the website pages, a card leads to the call-back form rather than a
 * checkout, and says which size was chosen in the form's note unless the visitor has written one.
 */
export function SetUpPackages() {
  const bookCall = (code: SetUpCode) => {
    const plan = PACKAGES.plans.find((item) => item.code === code);
    const notes = document.querySelector<HTMLTextAreaElement>(`#${CALL_FORM_ID} [name="notes"]`);
    if (plan && notes && !notes.value) {
      notes.value = `Interested in Bitwarden set-up: ${plan.name.toLowerCase()}.`;
    }
    scrollToId(CALL_FORM_ID);
  };

  return (
    <PackagesSection
      id="packages"
      endId="packages-end"
      keyword={PACKAGES.keyword}
      title={PACKAGES.title}
      lead={PACKAGES.lead}
      plans={PACKAGES.plans}
      kicker="Includes"
      chooseLabel={() => 'Book a call'}
      onChoose={bookCall}
    />
  );
}
