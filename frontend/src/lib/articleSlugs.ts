/**
 * Every guide's markdown, read into the server bundle at build time (`next.config.ts` loads `?raw` `.md` as text).
 * Not read from disk per request: the Cloudflare Worker has no `content/` directory to read, only what the build
 * bundled. Keyed by project-root path, `/content/articles/<file>.md`.
 */
const SOURCES = import.meta.glob<string>('/content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const PREFIX = '/content/articles/';

/** Not a guide in its own right — it documents how to publish one. */
const EXCLUDED = new Set(['overview.md']);

export function isExcludedArticle(filename: string): boolean {
  return EXCLUDED.has(filename);
}

export function articleFilenames(): string[] {
  return Object.keys(SOURCES)
    .map((key) => key.slice(PREFIX.length))
    .filter((file) => !EXCLUDED.has(file))
    .sort();
}

/** A guide's markdown, or `undefined` when there is no such file. */
export function articleSource(filename: string): string | undefined {
  return SOURCES[`${PREFIX}${filename}`];
}

export function getAllArticleSlugs(): string[] {
  return articleFilenames().map((filename) => filename.replace(/\.md$/, ''));
}
