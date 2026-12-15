import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

/**
 * The Cloudflare Worker build (_docs/deployment.md). Every page renders per request or is built once at build time,
 * and nothing revalidates, so the read-only static-assets cache is enough and no R2 bucket is needed.
 */
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
