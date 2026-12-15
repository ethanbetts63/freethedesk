// `npm run deploy`: builds the pushed main's frontend for Cloudflare Workers and deploys it with
// `opennextjs-cloudflare deploy` (_docs/deployment.md).
//
// It builds a clean copy of the commit, never this working tree, for two reasons:
//
// 1. The Worker would carry this machine's .env files. OpenNext bundles every `.env*` it finds into the Worker as
//    fallbacks for unset variables, and Next inlines the NEXT_PUBLIC_ ones, so a build here would ship the
//    development settings in .env.local (and any secret in it) to production.
// 2. What runs on Cloudflare is then exactly what Vercel and PythonAnywhere have: the commit on origin/main.
//
// The build runs with the Worker's own `vars` from wrangler.jsonc, since some of them are fixed at build time: the
// NEXT_PUBLIC_ values, DJANGO_API_URL (next.config's rewrites) and DEPLOY_HOST (the CSP).
//
// Workers serves public/ and /_next/static straight from its static assets, without running the Worker, so
// next.config's headers() never reach those files the way they do on Vercel. The same headers go into the assets'
// `_headers` file, read from next.config itself so the two cannot drift.

import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import ts from 'typescript';

const frontend = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const windows = process.platform === 'win32';

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: windows, ...options });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed (exit ${result.status}).`);
  }
  return result;
}

/**
 * next.config's site-wide headers as a Workers `_headers` file. next.config is evaluated as the build saw it: in
 * the copy, with the Worker's vars (the CSP depends on DEPLOY_HOST).
 */
async function writeAssetHeaders(copy, vars) {
  const cwd = process.cwd();
  const saved = { ...process.env };
  try {
    process.chdir(copy);
    Object.assign(process.env, vars);
    const { default: config } = await import(pathToFileURL(path.join(copy, 'next.config.ts')).href);
    const site = (await config.headers()).find((rule) => rule.source === '/(.*)');
    if (!site) throw new Error("deploy: next.config has no '/(.*)' headers.");
    const lines = ['/*', ...site.headers.map(({ key, value }) => `  ${key}: ${value}`)];
    writeFileSync(path.join(copy, '.open-next', 'assets', '_headers'), `${lines.join('\n')}\n`);
  } finally {
    process.chdir(cwd);
    process.env = saved;
  }
}

function git(...args) {
  return run('git', args, { cwd: frontend, stdio: ['ignore', 'pipe', 'inherit'] })
    .stdout.toString()
    .trim();
}

// Only what is pushed: Vercel builds origin/main on every push, and the two hosts should never differ.
git('fetch', '--quiet', 'origin', 'main');
const head = git('rev-parse', 'HEAD');
const pushed = git('rev-parse', 'origin/main');
if (head !== pushed) {
  console.error(
    `deploy: HEAD (${head.slice(0, 7)}) is not origin/main (${pushed.slice(0, 7)}).\n` +
      '        Push first, and deploy the backend if it changed; this deploys the pushed main.',
  );
  process.exit(1);
}

const config = ts.parseConfigFileTextToJson(
  'wrangler.jsonc',
  readFileSync(path.join(frontend, 'wrangler.jsonc'), 'utf8'),
);
if (config.error) throw new Error('deploy: wrangler.jsonc does not parse.');
const vars = config.config.vars ?? {};
for (const name of ['DEPLOY_HOST', 'DJANGO_API_URL']) {
  if (!vars[name]) throw new Error(`deploy: wrangler.jsonc sets no ${name}.`);
}

const work = mkdtempSync(path.join(os.tmpdir(), 'ftd-deploy-'));
try {
  console.log(`deploy: building ${head.slice(0, 7)} in ${work}`);
  // The frontend's tree at HEAD, unpacked as `<work>/frontend`. From the repository root: run in a subdirectory,
  // git archive keeps only that subdirectory's paths.
  const archive = path.join(work, 'frontend.tar');
  run('git', ['archive', '--format=tar', '-o', archive, 'HEAD', 'frontend'], {
    cwd: git('rev-parse', '--show-toplevel'),
  });
  run('tar', ['-xf', archive, '-C', work]);

  const copy = path.join(work, 'frontend');
  // Without the npm_* variables `npm run` set for this tree, which would point the copy's npm back here.
  const inherited = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !name.toLowerCase().startsWith('npm_')),
  );
  const env = { ...inherited, ...vars };
  run('npm', ['ci', '--no-audit', '--no-fund'], { cwd: copy, env });
  run('npx', ['opennextjs-cloudflare', 'build'], { cwd: copy, env });
  await writeAssetHeaders(copy, vars);
  run('npx', ['opennextjs-cloudflare', 'deploy'], { cwd: copy, env });
  console.log(`deploy: ${head.slice(0, 7)} is live on the Worker.`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
