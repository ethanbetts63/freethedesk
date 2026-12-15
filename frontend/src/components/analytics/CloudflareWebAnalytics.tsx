/**
 * Cloudflare Web Analytics, the Worker's stand-in for Vercel's Web Analytics and Speed Insights, which answer only on
 * Vercel (their script is served from Vercel's own `/_vercel/` paths, a 404 anywhere else). Cookieless, and
 * Cloudflare already serves every page, so it is no new third party. The token is public: it is in the page.
 * The layout renders this only on the production Worker; the host and its CSP are in next.config.ts.
 */
export function CloudflareWebAnalytics({ token }: { token: string }) {
  return (
    <script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
