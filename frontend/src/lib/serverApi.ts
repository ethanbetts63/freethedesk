import {
  CLIENT_IP_HEADER,
  clientIpFrom,
  PROXY_SECRET_HEADER,
  type ReadableCookies,
  type ReadableHeaders,
  serverApiFetch as sharedServerApiFetch,
} from '@freetheplatform/web-security';
import { cookies, headers } from 'next/headers';
import type { PublicSiteSettings } from './api';
import { onCloudflare } from './deploy';
import { SESSION_COOKIES } from './sessionCookies';

export const SERVER_API_BASE_URL = process.env.DJANGO_API_URL ?? 'http://127.0.0.1:8000';

/**
 * The visitor's address as the host's edge saw it, chosen by the deployment's own setting, never by which header
 * turned up: either header can be sent by a visitor to the host that does not overwrite it.
 *
 * Cloudflare: `cf-connecting-ip`, which Cloudflare sets on every request and a visitor cannot. It passes the
 * visitor's own `x-real-ip` and `x-forwarded-for` through, so the shared `clientIpFrom`, which trusts those, would
 * let anyone pick the address Django throttles and logs.
 *
 * Vercel: the shared `clientIpFrom`, safe there because Vercel overwrites both of the headers it reads.
 */
export function visitorAddressFrom(incoming: ReadableHeaders): string | null {
  if (onCloudflare()) return incoming.get('cf-connecting-ip')?.trim() || null;
  return clientIpFrom(incoming);
}

/**
 * The visitor's address and the proxy secret, for a Server Action that calls Django with a bare `fetch` rather than
 * `serverApiFetch` (the sign-in, password-reset and anonymous form actions, which must not forward the cookie jar).
 * Without them Django sees the host's one egress address, and throttles every visitor's sign-in in one bucket.
 * The same pair, under the same rule, as the shared `serverApiFetch` sends: both or neither.
 */
export async function visitorAddressHeaders(): Promise<Record<string, string>> {
  const clientIp = visitorAddressFrom(await headers());
  const proxySecret = process.env.FTP_PROXY_SECRET;
  if (!clientIp || !proxySecret) return {};
  return { [CLIENT_IP_HEADER]: clientIp, [PROXY_SECRET_HEADER]: proxySecret };
}

/**
 * The authenticated reader for a Server Action. The request policy is the
 * shared one; what is local is the base URL and reading Next's cookie store.
 */
export async function serverApiFetch(
  path: string,
  init: RequestInit = {},
  // A caller's own jar in place of the request's: the verify-by-code flow
  // forwards the cookies its sign-in call just issued, which the browser
  // does not hold yet.
  cookieStore?: ReadableCookies,
): Promise<Response> {
  const incoming = await headers();
  return sharedServerApiFetch(
    `${SERVER_API_BASE_URL}${path}`,
    cookieStore ?? (await cookies()),
    init,
    {
      // The session cookies and nothing else. Without this the whole jar goes:
      // analytics, consent flags, and anything else the origin holds, none of
      // which Django reads. `csrftoken` is always forwarded by the shared helper.
      forwardCookies: SESSION_COOKIES,
      // Without it, Django's CSRF check refuses every HTTPS write (no Origin, no Referer).
      origin: incoming.get('origin'),
      // Otherwise Django sees the host's egress address; sent with FTP_PROXY_SECRET.
      clientIp: visitorAddressFrom(incoming),
    },
  );
}

/** What /licensing and /seo sell online. */
export const CHECKOUT_PRICE_FIELDS = [
  'licensing_price',
  'contracts_price',
  'complete_price',
  'seo_essentials_price',
  'seo_plus_price',
  'seo_complete_price',
] as const satisfies readonly (keyof PublicSiteSettings)[];

/**
 * What the homepage price list and the website development pages quote. Separate from the checkout prices so a frontend
 * that reaches production before the backend migration fails only the pages
 * that need these, not the two that take payments.
 */
export const SERVICE_PRICE_FIELDS = [
  'hourly_rate',
  'discovery_hours',
  'website_one_page_price',
  'website_small_pages',
  'website_small_page_price',
  'website_large_pages',
  'website_large_page_price',
] as const satisfies readonly (keyof PublicSiteSettings)[];

/**
 * Pricing is read fresh on every request rather than cached, so a change in the
 * admin is live immediately. The pages that call it therefore never prerender;
 * their route files set `dynamic = "force-dynamic"` to make that explicit rather
 * than leaving it implied by this fetch option.
 *
 * Throws rather than falling back. There used to be a table of "0.00" defaults
 * here so a hiccup could not take /seo and /licensing down, but rendering a
 * plausible-looking wrong price is worse than a 500: those prices reach the page
 * as advertised amounts and get published into Offer structured data, where
 * Google caches them. A failed render is visible and recoverable; a $0.00 price
 * quoted to a customer is neither.
 */
export async function getSiteSettingsServer(
  required: readonly (keyof PublicSiteSettings)[] = CHECKOUT_PRICE_FIELDS,
): Promise<PublicSiteSettings> {
  const response = await fetch(`${SERVER_API_BASE_URL}/api/site-settings/`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`Site settings request failed with ${response.status}.`);
  }

  const settings = (await response.json()) as PublicSiteSettings;
  // A partial payload would otherwise render as "undefined" - the same class of
  // silently-wrong price the fallback used to cause.
  const missing = required.filter((field) => !settings[field]);
  if (missing.length) {
    throw new Error(`Site settings response is missing pricing: ${missing.join(', ')}.`);
  }
  return settings;
}
