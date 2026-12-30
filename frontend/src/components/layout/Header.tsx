import Link from 'next/link';
import { Phone } from 'lucide-react';

import { CONTACT } from '@/lib/contact';
import { focusRingClassName } from '@/lib/controlState';
import { PRIMARY_NAVIGATION } from '@/lib/siteConfig';
import { SessionLink } from '@/components/layout/SessionLink';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Wordmark } from '@/components/Wordmark';
import {
  NAV_LINK,
  navCtaClassName,
  mobileNavCtaClassName,
  mobileNavRowClassName,
  type NavItem,
} from '@/components/layout/navigation';

const NAV: NavItem[] = [...PRIMARY_NAVIGATION];

const callLabel = `Call freethedesk on ${CONTACT.phone}`;

/**
 * The call button, as on Scootershop's header: the number beside Contact on a computer, and a filled icon beside the
 * menu button on a phone. A pill, outlined on a computer so it does not compete with the filled Contact button. Below
 * `xl` it is the icon alone: at 1024px a signed-in row (Dashboard and Log out) has no room for the number.
 */
const desktopCallClassName = `inline-flex size-[var(--tap-min)] shrink-0 items-center justify-center gap-xs whitespace-nowrap rounded-pill border border-action-primary text-label xl:w-auto xl:px-m font-strong tracking-label-eyebrow text-text-action transition-colors duration-200 hover:bg-action-primary hover:text-text-on-dark ${focusRingClassName}`;

const mobileCallClassName = `inline-flex size-[var(--tap-min)] shrink-0 items-center justify-center rounded-pill bg-action-primary text-text-on-dark transition-colors duration-200 hover:bg-surface-dark-hover ${focusRingClassName}`;

/** The number is a row in the menu too, written out. */
const callRowClassName =
  'mt-s flex min-h-[var(--tap-min)] items-center gap-xs px-s text-lead font-heavy text-text-primary';

export function Header() {
  return (
    <SiteHeader
      translucent
      linkStyle="body"
      items={NAV}
      logo={<Wordmark href="/" priority />}
      cta={
        <Link href="/contact" className={navCtaClassName}>
          Contact
        </Link>
      }
      mobileCta={
        <Link href="/contact" className={mobileNavCtaClassName}>
          Contact<span aria-hidden="true">&rarr;</span>
        </Link>
      }
      mobileActions={
        <a href={CONTACT.phoneHref} className={mobileCallClassName} aria-label={callLabel}>
          <Phone className="size-5" aria-hidden="true" />
        </a>
      }
      // Login is last, plain: a new visitor has no account. Reads
      // Login or Log out from the session cookies on the server, so the word
      // is right on first paint with no profile request behind it.
      actions={
        <>
          <a href={CONTACT.phoneHref} className={desktopCallClassName} aria-label={callLabel}>
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">{CONTACT.phone}</span>
          </a>
          <SessionLink className={NAV_LINK.body} loginLabel="Login" dashboardHref="/dashboard" />
        </>
      }
      mobileExtra={
        <>
          <SessionLink
            className={mobileNavRowClassName}
            loginLabel="Login"
            dashboardHref="/dashboard"
            trailing={
              <span aria-hidden="true" className="text-text-action">
                &rarr;
              </span>
            }
          />
          <a href={CONTACT.phoneHref} className={callRowClassName}>
            <Phone className="size-5 shrink-0 text-text-action" aria-hidden="true" />
            {CONTACT.phone}
          </a>
        </>
      }
    />
  );
}
