# Deployment

Read [`../../freetheplatform/_docs/deployment-standard.md`](../../freetheplatform/_docs/deployment-standard.md)
first. It owns the family-wide GitHub credential, PythonAnywhere sequence and
backend/frontend ordering. This file records the FreeTheDesk-specific values,
and where FreeTheDesk differs: since 2026-12-15 its frontend runs on Cloudflare
Workers, not Vercel (see [Frontend](#frontend-cloudflare-workers)).

## Runtime floors

- **Python 3.12** — the version selected for the PythonAnywhere web app. The
  virtualenv and both lockfiles must use 3.12. The host's user-level
  `pip-sync` currently runs under 3.13, but that is not the interpreter serving
  this application.
- **`Django<6.1`** — PythonAnywhere serves MySQL 8.0.42, while Django 6.1
  requires MySQL 8.4. Moving Django means moving the database first.
- **FreeThePlatform v0.25.0 or later** — v0.25.0 is the first release that
  supports both Python 3.13 and Django 6.0. The previous v0.22.0 metadata
  required Python 3.14 and cannot be installed on this host.

## First-time virtualenv setup

Run this from a PythonAnywhere Bash console. Never run `pip-sync` against the
system interpreter: it will try to uninstall PythonAnywhere's root-owned
packages.

```bash
python3.12 -m venv /home/ethanbetts/freethedesk/venv
source /home/ethanbetts/freethedesk/venv/bin/activate
python -m pip install --upgrade pip pip-tools
which python
python --version
python -m piptools sync /home/ethanbetts/freethedesk/requirements.txt
```

`which python` must print a path below
`/home/ethanbetts/freethedesk/venv/`, and the version must be 3.12.
In the PythonAnywhere Web tab, set **Virtualenv** to:

```text
/home/ethanbetts/freethedesk/venv
```

Later consoles re-enter it with
`source /home/ethanbetts/freethedesk/venv/bin/activate`. Invoke sync as
`python -m piptools sync`, not bare `pip-sync`: Bash can retain the old
`~/.local/bin/pip-sync` command in its lookup cache after activation, which
runs under Python 3.13 and targets PythonAnywhere's system packages.

## Before pulling

Back up MySQL and confirm production carries `SECRET_KEY`,
`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SITE_URL`, the database settings,
and the provider credentials used for email and SMS. Settings fail closed when
the first four production values are absent.

Set `FTP_PROXY_SECRET` — the same 32 or more random characters — in the
PythonAnywhere web app's environment and as a **Secret** on the `freethedesk`
Worker (Cloudflare dashboard → Workers → freethedesk → Settings → Variables and
Secrets; never in `wrangler.jsonc`, never `NEXT_PUBLIC_`). Until Vercel is
retired, keep Vercel's copy too, so a rollback works. Server Actions send it
beside the visitor's address, and Django believes that address only when the
two match; unset, every server-side call is throttled and logged as the host's
egress address, and `check --deploy` warns (`ftp_security.W008`). On Cloudflare
the visitor's address is read from `cf-connecting-ip`, chosen by
`DEPLOY_HOST=cloudflare`, never by which headers arrive
(`frontend/src/lib/serverApi.ts`). See
[security-standard.md §6](../../freetheplatform/_docs/security-standard.md#6-client-addresses).

## Deploy

With the shared ordering guard in place and `workon freethedesk` active:

```bash
cd /home/ethanbetts/freethedesk
git pull --ff-only
python -m piptools sync requirements.txt
python manage.py migrate
python manage.py check --deploy
python manage.py collectstatic --noinput
```

Then reload the PythonAnywhere web app, and deploy the frontend only after the
backend is healthy.

The order is: push to `main`, the backend above, then the frontend:

```bash
cd frontend
npm run deploy
```

Pushing doesn't put the Cloudflare frontend live, so the Ignored Build Step
dance in the standard's Ordering section isn't needed for it. Vercel still
builds every push until it is retired; its domains no longer point at it.

## Frontend (Cloudflare Workers)

The Worker is `freethedesk` in Cloudflare account
`29944bbbf55b03e8707b7f95212064f0`, built with the OpenNext adapter
(`@opennextjs/cloudflare`). `www.freethedesk.com.au` and `freethedesk.com.au`
are its Custom Domains; the apex goes to `www` by the zone's Redirect Rule
"apex to www" (308, query kept), and "Always Use HTTPS" sends `http` to `https`
(301). `api.freethedesk.com.au` is unchanged: a DNS-only CNAME to
PythonAnywhere.

- **Settings** are the `vars` in `frontend/wrangler.jsonc`, checked in:
  `DEPLOY_HOST`, `SITE_ENV`, `DJANGO_API_URL` and the public `NEXT_PUBLIC_*`
  values. The one secret, `FTP_PROXY_SECRET`, lives only in the dashboard.
- **Deploy only with `npm run deploy`** (`frontend/scripts/deploy-cloudflare.mjs`),
  never bare `wrangler deploy` and never `opennextjs-cloudflare deploy` from
  your own checkout. The adapter bundles every `.env*` file it finds into the
  Worker, and Next inlines `NEXT_PUBLIC_*` and `next.config.ts` at build time.
  So the script refuses unless `HEAD` is `origin/main`, builds a clean
  `git archive` copy with `wrangler.jsonc`'s vars as the build environment,
  writes `next.config.ts`'s site headers into the static files' `_headers`,
  and deploys that. `npm ci` there installs the private package over this
  machine's GitHub SSH access; `GH_TOKEN` and `vercel-install.sh` are Vercel's
  only.
- **Local preview**: `npm run preview:cloudflare` (port 4880). It bundles
  `.env.local`, so never deploy its output.
- **Analytics**: Cloudflare Web Analytics, injected by the zone's automatic
  setup (nothing in the code); Clarity and GA as before, on when
  `SITE_ENV=production`. Vercel Analytics and Speed Insights render only on
  Vercel.
- **Roll back** to a previous Worker version: dashboard → Workers →
  freethedesk → Deployments, or `npx wrangler rollback`.

### Vercel, the rollback until 2026-12-22

Vercel stays live and untouched for a week. To move the site back to it:

1. Workers → freethedesk → Domains: remove `www.freethedesk.com.au` and
   `freethedesk.com.au`.
2. DNS → add both records as they were: `www` CNAME
   `333c9b4646fddc38.vercel-dns-016.com` and `freethedesk.com.au` CNAME
   `333c9b4646fddc38.vercel-dns-016.com`, each DNS only, TTL Auto.
3. Rules → Redirect Rules: disable "apex to www" (Vercel redirects the apex
   itself).

After the week, see `_docs/to_do.md` for retiring the Vercel project.
