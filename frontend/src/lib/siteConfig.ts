// Default to the canonical host. The apex 308-redirects to www, so an apex
// default would silently publish redirecting URLs in canonicals, @ids, OG
// tags and the sitemap wherever NEXT_PUBLIC_SITE_URL is unset.
//
// This file is a leaf on purpose: no imports, so `robots.txt` and `sitemap.ts`
// can take the origin without dragging `lib/seo` into a statically-rendered
// route's module graph.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.freethedesk.com.au'
).replace(/\/$/, '');

/*
 * Websites and SEO lead: they are the business. Dealerships are in the footer
 * alone (owner, 2026-11-04): one line of the business, not a menu item.
 */
export const PRIMARY_NAVIGATION = [
  {
    href: '/seo',
    label: 'SEO',
    items: [
      { href: '/seo', label: 'SEO audits' },
      { href: '/google-business-profile-optimisation', label: 'Business Profile optimisation' },
      { href: '/ai-seo-perth', label: 'AI SEO' },
      { href: '/website-migration-seo-perth', label: 'Website migration SEO' },
    ],
  },
  {
    href: '/website-development',
    label: 'Websites',
    items: [
      { href: '/website-development', label: 'Website development' },
      { href: '/wordpress-web-design-perth', label: 'WordPress website redesign' },
      { href: '/tradie-web-design-perth', label: 'Tradie web design' },
      { href: '/hacked-website-perth', label: 'Hacked website replacement' },
      // In the Websites menu too (owner, 2026-12-11).
      { href: '/b2c-seo-website-builder', label: 'Claude plugin' },
    ],
  },
  {
    href: '/automation',
    label: 'Automation',
    // A menu since the Claude developer page (owner, 2026-12-17).
    items: [
      { href: '/automation', label: 'Business automation' },
      { href: '/claude-developer-australia', label: 'Claude workflows' },
      { href: '/bitwarden-setup-for-business', label: 'Password manager set-up' },
    ],
  },
  // Login is not here: the header puts it after the Contact button, plain, since
  // a new visitor has no account and Contact is the CTA.
] as const;

export const FOOTER_NAVIGATION = [
  { href: '/seo', label: 'SEO audits' },
  { href: '/google-business-profile-optimisation', label: 'Business Profile optimisation' },
  { href: '/ai-seo-perth', label: 'AI SEO' },
  { href: '/website-migration-seo-perth', label: 'Website migration SEO' },
  { href: '/website-development', label: 'Website development' },
  { href: '/wordpress-web-design-perth', label: 'WordPress website redesign' },
  { href: '/tradie-web-design-perth', label: 'Tradie web design' },
  { href: '/hacked-website-perth', label: 'Hacked website replacement' },
  { href: '/automation', label: 'Automation' },
  { href: '/claude-developer-australia', label: 'Claude workflows' },
  { href: '/bitwarden-setup-for-business', label: 'Password manager set-up' },
  { href: '/dealers', label: 'Dealerships' },
  { href: '/licensing', label: 'Online licensing' },
  { href: '/guides', label: 'SEO & website guides' },
  // A free tool, not a service to sell (owner, 2026-12-09); also in the Websites menu since 2026-12-11.
  { href: '/b2c-seo-website-builder', label: 'Website redesign plugin' },
  { href: '/affiliates', label: 'Affiliate program' },
  { href: '/contact', label: 'Contact' },
  // No Login row: the header's entry reads the session and says Log out when
  // there is one, and a second copy here would have to do the same.
] as const;

/**
 * The suburb pages, in a footer column of their own. They are in no menu, so the footer is how
 * every page links to them. Subiaco was the trial (2026-10-07); the four northern suburbs
 * followed it (owner, 2026-12-06).
 */
export const SUBURB_NAVIGATION = [
  { href: '/web-design-inglewood', label: 'Web design Inglewood' },
  { href: '/web-design-kingsley', label: 'Web design Kingsley' },
  { href: '/web-design-mirrabooka', label: 'Web design Mirrabooka' },
  { href: '/web-design-noranda', label: 'Web design Noranda' },
  { href: '/web-design-subiaco', label: 'Web design Subiaco' },
] as const;

/**
 * When someone answers. Printed in the footer and published in the business
 * schema from this one record, and kept the same as the Business Profile's
 * hours, so a searcher reads one answer everywhere.
 */
export const OPENING_HOURS = {
  days: 'Monday to Friday',
  opens: '9 am',
  closes: '5 pm',
  /** The footer's day-by-day list, written the way the Business Profile shows it. */
  week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  dayHours: '9:00 AM – 5:00 PM',
  schema: {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
} as const;

/**
 * The zone every timestamp is read in. A DRF `DateTimeField` arrives as UTC,
 * so without this a sale recorded at 8am reads as the previous evening. Date-
 * only values are calendar dates and deliberately skip it — see
 * `lib/formatting`.
 */
export const SITE_TIMEZONE = 'Australia/Perth';

/**
 * The site's name as it appears in `siteName`, in a `WebSite` node, and
 * anywhere a schema node has to say whose site this is.
 */
export const SITE_NAME = 'freethedesk';

/**
 * The one fallback link-preview image, and its real dimensions.
 *
 * Only the default asset carries width and height: a page-supplied image is a
 * photograph whose size the metadata builder does not know, and stating it
 * wrongly is worse than omitting it.
 */
export const DEFAULT_OG_IMAGE = '/og-images/og-default.webp';
export const DEFAULT_OG_WIDTH = 1200;
export const DEFAULT_OG_HEIGHT = 630;
