import Link from 'next/link';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { CONTACT } from '@/lib/contact';

import { Header } from './Header';

// An async Server Component that reads the session cookies; signed out here.
vi.mock('@/components/layout/SessionLink', () => ({
  SessionLink: ({ loginLabel }: { loginLabel: string }) => <Link href="/login">{loginLabel}</Link>,
}));

const callName = `Call freethedesk on ${CONTACT.phone}`;

describe('site header', () => {
  it('has a call button naming the number in the desktop row, with Contact and Login kept', () => {
    render(<Header />);

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
    const call = within(nav).getByRole('link', { name: callName });
    expect(call).toHaveAttribute('href', CONTACT.phoneHref);
    expect(call).toHaveTextContent(CONTACT.phone);
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    expect(within(nav).getByRole('link', { name: 'Login' })).toHaveAttribute('href', '/login');
  });

  it('shows one call icon beside the menu button on a phone, and the menu keeps the number and Login', () => {
    const { container } = render(<Header />);

    const outsideMenu = [...container.querySelectorAll('header a[href^="tel:"]')].filter(
      (link) => !link.closest('details') && !link.closest('nav'),
    );
    expect(outsideMenu).toHaveLength(1);
    expect(outsideMenu[0]).toHaveAccessibleName(callName);
    expect(outsideMenu[0]).toHaveAttribute('href', CONTACT.phoneHref);

    const menuNumbers = [...container.querySelectorAll('header details a[href^="tel:"]')];
    expect(menuNumbers.map((link) => link.textContent)).toEqual([CONTACT.phone]);
    expect(container.querySelector('header details a[href="/login"]')).not.toBeNull();
  });
});
