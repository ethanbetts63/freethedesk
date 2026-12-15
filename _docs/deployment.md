# Deployment

Read [`../../freetheplatform/_docs/deployment-standard.md`](../../freetheplatform/_docs/deployment-standard.md)
first. It owns the family-wide GitHub credential, PythonAnywhere sequence and
backend/frontend ordering. This file records the FreeTheDesk-specific values,
and where FreeTheDesk differs: since 2026-12-15 its frontend runs on Cloudflare
Workers, not Vercel (see [Frontend](#frontend-cloudflare-workers)). The Vercel
project was deleted the same day; there is no Vercel deployment to fall back to.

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
Secrets; never in `wrangler.jsonc`, never `NEXT_PUBLIC_`). Server Actions send it
beside the visitor's address, and Django believes that address only when the
two match; unset, every server-side call is throttled and logged as the Worker's
egress address, and `check --deploy` warns (`ftp_security.W008`). The visitor's
address is read from `cf-connecting-ip` only, never the visitor-settable
`x-real-ip` or `x-forwarded-for` (`frontend/src/lib/serverApi.ts`). See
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

Pushing doesn't put the frontend live, so the Ignored Build Step dance in the
standard's Ordering section doesn't apply: nothing builds on push.

## Frontend (Cloudflare Workers)

The Worker is `freethedesk` in Cloudflare account
`29944bbbf55b03e8707b7f95212064f0`, built with the OpenNext adapter
(`@opennextjs/cloudflare`). `www.freethedesk.com.au` and `freethedesk.com.au`
are its Custom Domains; the apex goes to `www` by the zone's Redirect Rule
"apex to www" (308, query kept), and "Always Use HTTPS" sends `http` to `https`
(301). `api.freethedesk.com.au` is unchanged: a DNS-only CNAME to
PythonAnywhere.

- **Settings** are the `vars` in `frontend/wrangler.jsonc`, checked in:
  `SITE_ENV`, `DJANGO_API_URL` and the public `NEXT_PUBLIC_*` values.
  `SITE_ENV=production` is what turns Clarity on; `next dev` and local builds
  leave it unset. The one secret, `FTP_PROXY_SECRET`, lives only in the dashboard.
- **Deploy only with `npm run deploy`** (`frontend/scripts/deploy-cloudflare.mjs`),
  never bare `wrangler deploy` and never `opennextjs-cloudflare deploy` from
  your own checkout. The adapter bundles every `.env*` file it finds into the
  Worker, and Next inlines `NEXT_PUBLIC_*` and `next.config.ts` at build time.
  So the script refuses unless `HEAD` is `origin/main`, builds a clean
  `git archive` copy with `wrangler.jsonc`'s vars as the build environment,
  writes `next.config.ts`'s site headers into the static files' `_headers`,
  and deploys that. `npm ci` there installs the private package over this
  machine's GitHub SSH access; no `GH_TOKEN` is needed.
- **Local preview**: `npm run preview:cloudflare` (port 4880). It bundles
  `.env.local`, so never deploy its output.
- **Analytics**: Cloudflare Web Analytics, injected by the zone's automatic
  setup (nothing in the code); Clarity on when `SITE_ENV=production`, GA when
  its id is set. Vercel Analytics and Speed Insights were removed with Vercel.
- **Roll back** to a previous Worker version: dashboard → Workers →
  freethedesk → Deployments, or `npx wrangler rollback`.

## OVH server (Kamal): live since 2026-12-15

Since 2026-12-15, 20:41 AWST, `api.freethedesk.com.au` is this repository as a
container on the OVH server `ftd-syd-1` (Sydney), deployed with Kamal from
this Mac and reached only through the Cloudflare Tunnel `ftd-syd-1`. The
PythonAnywhere web app is disabled but intact, as the rollback for two weeks;
the PythonAnywhere sections above describe it, not production. The plan, the
cut-over record and the rollback steps are in
`redesigns/.notes/backend-hosting-runbook.md` (outside this repository).

| File                                  | What it is                                                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Dockerfile`                          | Python 3.12 slim (Debian trixie), two stages. freetheplatform is fetched with a build secret that never reaches a layer                                |
| `.dockerignore`                       | Keeps `.env`, the venv, private media and the frontend out, except `frontend/content/` and `frontend/public/logo-mark.png`, which the API reads        |
| `bin/docker-entrypoint`               | In the web container, `migrate` and `check --deploy --fail-level WARNING` before gunicorn; a failure keeps the old container serving                   |
| `config/gunicorn_conf.py`             | 2 workers × 2 threads (`WEB_CONCURRENCY`), 60 s timeout                                                                                                |
| `config/deploy.yml`                   | Production: `api.freethedesk.com.au`, database `freethedesk` on the `infra-mysql` accessory, volume `freethedesk_private_media` at `/app/private-media` |
| `config/deploy.rehearsal.yml`         | `kamal deploy -d rehearsal`: `api-next.freethedesk.com.au`, its own database and volume, no Mailgun or Twilio credentials                              |
| `.kamal/secrets-common`, `secrets`, … | Lookups only, from Bitwarden Secrets Manager through Kamal's `bitwarden-sm` adapter; no value is ever in the repository                                |

What changed for PythonAnywhere too, all harmless there:

- **`gunicorn` and `whitenoise`** are in `requirements.in`. WhiteNoise serves
  the admin's and DRF's static files wherever `DEBUG` is off, from the
  manifest `collectstatic` writes (`STORAGES`); PythonAnywhere's own static
  mapping keeps working.
- **`/up`** (`core.utils.middleware.UpCheckMiddleware`, first in
  `MIDDLEWARE`) answers kamal-proxy's health check before the host check, with
  `SELECT 1`. A request through Cloudflare (it carries `CF-Connecting-IP`)
  falls through to a 404. `/api/health/` stays the uptime monitor's address.
- **`TRUST_CF_CONNECTING_IP`**, off unless set. On the OVH server it is `true`,
  and `CloudflareClientMiddleware` makes Cloudflare's `CF-Connecting-IP` the
  request's address, the way `ForwardedClientMiddleware` does for a verified
  Server Action (which still wins: it runs after). `check --deploy` warns
  (`core.W001`, `core.W002`) if the setting is on and the middleware is missing
  or misplaced. It must stay off on PythonAnywhere, where anyone can send the
  header.
- **`LOGGING`** sends everything at INFO and above to stderr, so
  `kamal app logs` shows it.

Secrets live in Bitwarden Secrets Manager (organisation `freethedesk`, project
`ftd-servers`, shared by every site): `FREETHEDESK_<NAME>` for production,
`FREETHEDESK_REHEARSAL_<NAME>` for the rehearsal, and unprefixed server-wide
ones such as `GITHUB_TOKEN`. Before a deploy, `colima start`; then run Kamal as
`kamal-ftd` (`../ftd-infra/bin/kamal-ftd`, linked into `~/.local/bin`), which
reads the machine account's access token from `~/.config/ftd/bws-token` into
`BWS_ACCESS_TOKEN` for that one command: `kamal-ftd deploy -d rehearsal`.
New values go in with `../ftd-infra/bin/bws-secret`, never typed or printed.

### Vercel, retired 2026-12-15

The Vercel project `freethedesk` (team `nahte12321-3250s-projects`) was deleted
on 2026-12-15, with its domains, deployments and environment variables. There is
no rollback to Vercel: roll back to an earlier Worker version (above). The other
family sites (allbikes, bloomprint, splitcart, punchnotes, ftd-samples) are
still on Vercel; `samples.freethedesk.com.au` belongs to ftd-samples.
