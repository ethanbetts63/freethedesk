'use client';

/* Component registry: freetheplatform/frontend/registry/src/components/analytics/GoogleAnalytics.tsx
   Copied, not imported. Edit the registry and re-sync; a deliberate local
   change here must be marked. See _docs/component-registry.md. */
import { Suspense, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const GA_SCRIPT_ID = 'google-analytics';

type GtagFunction = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
  }
}

function isRouteOrDescendant(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

/**
 * Installs gtag.js once. `send_page_view: false` because the built-in view fires once per load and App Router
 * navigations are not loads; the route effect sends every view.
 *
 * `page_location` goes in a `set` before the `config`, never in the `config` itself: a config parameter outranks
 * every later `set` (gtag's order is event > config > set), so a location given there stays on every hit that does not
 * name its own, and each custom event of the visit is reported against its landing page. Set first, no hit falls back
 * to `document.location` and its query; set again on each navigation, every hit carries the page it came from.
 */
function installGtag(measurementId: string, pageLocation: string) {
  if (window.gtag) return;

  const dataLayer = (window.dataLayer ??= []);

  window.gtag = function gtag() {
    // `arguments`, not a rest array: gtag.js silently drops plain arrays from the queue.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('set', { page_location: pageLocation });
  window.gtag('config', measurementId, { send_page_view: false });

  const script = document.createElement('script');
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

/**
 * The only query parameters GA ever sees. GA4 reads campaign attribution (`utm_*`) and ad-click
 * identifiers (`gclid` and its iOS/web variants, which Google Ads conversions depend on) from
 * `page_location`'s query, so these pass through; everything else is dropped, because a query can
 * carry secrets (`payment_intent_client_secret`) and nothing else here is worth the risk.
 */
const ALLOWED_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'gclid',
  'gbraid',
  'wbraid',
  'dclid',
]);

function allowedQuery(searchParams: URLSearchParams): string {
  const kept = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (ALLOWED_PARAMS.has(key)) kept.append(key, value);
  });
  const query = kept.toString();
  return query ? `?${query}` : '';
}

/** Origin, path and the allow-listed parameters: all of a URL GA may receive. */
function gaPageLocation(pathname: string, search: string): string {
  return `${window.location.origin}${pathname}${allowedQuery(new URLSearchParams(search))}`;
}

/** The tracker's exclusions, once it has mounted; `null` until then, so early events wait for it. */
let activeExclusions: readonly string[] | null = null;

/** Events sent before gtag was installed (a landing page's own mount effects run before the tracker's). */
let pendingEvents: [string, Record<string, unknown>, string][] = [];

const MAX_PENDING_EVENTS = 20;

function isExcluded(pathname: string) {
  return (activeExclusions ?? []).some((route) => isRouteOrDescendant(pathname, route));
}

/**
 * Sends a GA4 event named for the page it happened on. The location is read when the event is sent, so an event
 * fired from a page's mount effect, which runs before the tracker's effect on the same navigation, still carries its
 * own page. An event sent before gtag is installed is held until the tracker installs it, and dropped if that page is
 * one GA must not see; so is an event on an excluded route.
 */
export function sendGaEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const { pathname, search } = window.location;
  if (window.gtag && activeExclusions) {
    if (isExcluded(pathname)) return;
    window.gtag('event', name, { ...params, page_location: gaPageLocation(pathname, search) });
    return;
  }
  if (pendingEvents.length < MAX_PENDING_EVENTS) {
    pendingEvents.push([name, params, `${pathname}${search}`]);
  }
}

function flushPendingEvents() {
  const queued = pendingEvents;
  pendingEvents = [];
  for (const [name, params, url] of queued) {
    const parsed = new URL(url, window.location.origin);
    if (isExcluded(parsed.pathname)) continue;
    window.gtag?.('event', name, {
      ...params,
      page_location: gaPageLocation(parsed.pathname, parsed.search),
    });
  }
}

function GoogleAnalyticsTracker({
  measurementId,
  excludedRoutes,
}: {
  measurementId: string;
  excludedRoutes: readonly string[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // A string dependency: an inline `excludedRoutes` array is new every render.
  const excluded = excludedRoutes.join('\n');

  /** The last URL reported, so re-renders and strict-mode double effects do not double-count. */
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    const routes = excluded ? excluded.split('\n') : [];
    activeExclusions = routes;
    if (routes.some((route) => isRouteOrDescendant(pathname, route))) {
      // Nothing here may reach GA, including anything queued before this effect ran.
      pendingEvents = [];
      return;
    }

    // Only allow-listed parameters leave the browser: a query can carry secrets.
    const pageLocation = gaPageLocation(pathname, searchParams.toString());
    if (lastSent.current === pageLocation) return;
    lastSent.current = pageLocation;

    installGtag(measurementId, pageLocation);

    // Every later hit without a location of its own (custom events, user_engagement, enhanced measurement) takes it from here.
    window.gtag?.('set', { page_location: pageLocation });
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: pageLocation,
    });
    flushPendingEvents();
  }, [pathname, searchParams, measurementId, excluded]);

  return null;
}

/**
 * Google Analytics 4, one page view per client-side navigation.
 *
 * Only the origin, the path and allow-listed campaign and ad-click parameters are sent (integrations-standard.md section 8). `excludedRoutes` is
 * prefix-based and keeps internal screens (staff portal) and credential or token routes (login, password reset,
 * payment return) out of GA entirely. It is not the session-recording list, which is a security decision in `lib/routePolicy.ts`.
 *
 * The Suspense boundary is required: `useSearchParams` would otherwise turn every static page into an empty shell.
 */
export function GoogleAnalytics({
  measurementId,
  excludedRoutes = [],
}: {
  measurementId: string;
  excludedRoutes?: readonly string[];
}) {
  return (
    <Suspense fallback={null}>
      <GoogleAnalyticsTracker measurementId={measurementId} excludedRoutes={excludedRoutes} />
    </Suspense>
  );
}

export default GoogleAnalytics;
