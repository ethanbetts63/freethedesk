/**
 * Which host is serving this deployment, from settings the host itself carries, never from a request header: a
 * visitor can send any header to either host (a `cf-connecting-ip` to Vercel, say), but cannot set a deployment's
 * environment.
 *
 * Read per call rather than at module load. On the Cloudflare Worker the variables are copied into `process.env`
 * per request, so a value captured while the module first loaded could be read before they are there.
 *
 * Cloudflare: the Worker's `DEPLOY_HOST=cloudflare` and `SITE_ENV=production`, both in `wrangler.jsonc` and in the
 * environment of the build `npm run deploy` runs. Vercel: its own `VERCEL_ENV`. See _docs/deployment.md.
 */
export function onCloudflare(): boolean {
  return process.env.DEPLOY_HOST === 'cloudflare';
}

/**
 * The real site, on whichever host serves it: Vercel's production deployment, or the production Worker. False for
 * local work and Vercel previews, so neither files sessions under the real analytics properties.
 */
export function isProductionSite(): boolean {
  if (onCloudflare()) return process.env.SITE_ENV === 'production';
  return process.env.VERCEL_ENV === 'production';
}
