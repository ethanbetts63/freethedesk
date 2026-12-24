# Deployment

Read [`../../freetheplatform/_docs/deployment-standard.md`](../../freetheplatform/_docs/deployment-standard.md)
first. It owns the family-wide GitHub credential, the Kamal backend sequence
and backend/frontend ordering. This file records the FreeTheDesk-specific
values, and where FreeTheDesk differs. The backend runs on the OVH server
`ftd-syd-1` since 2026-12-15 (see [OVH server](#ovh-server-kamal-live-since-2026-12-15)),
and the frontend on Cloudflare Workers since 2026-12-15 (see
[Frontend](#frontend-cloudflare-workers)).

## Runtime floors

- **Python 3.12** — the image's base (`ARG PYTHON` in the `Dockerfile`), so the
  version both lockfiles are resolved with. The development machine's Python
  doesn't count.
- **MySQL 8.4** — the server's shared `infra-mysql` (8.4.13, pinned in
  `ftd-infra/config/deploy.yml`). `requirements.in` still caps Django below 6.1,
  which was for PythonAnywhere's MySQL 8.0; that reason went with the move.
- **FreeThePlatform v0.25.0 or later** — v0.25.0 is the first release that
  supports both Python 3.13 and Django 6.0. The previous v0.22.0 metadata
  required Python 3.14 and cannot be installed in the image.

## Before deploying

Back up first when the deploy migrates: `sudo ftd-backup` on the server.
Production's secrets are in Bitwarden Secrets Manager as `FREETHEDESK_<NAME>`
(`config/deploy.yml` lists them); settings fail closed when `SECRET_KEY`,
`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` or `SITE_URL` is absent. A new one
goes in with `../ftd-infra/bin/bws-secret` before the deploy that reads it.

`FTP_PROXY_SECRET` — the same 32 or more random characters — is
`FREETHEDESK_FTP_PROXY_SECRET` for the API and a **Secret** on the
`freethedesk` Worker (Cloudflare dashboard → Workers → freethedesk → Settings →
Variables and Secrets; never in `wrangler.jsonc`, never `NEXT_PUBLIC_`). Server
Actions send it beside the visitor's address, and Django believes that address
only when the two match; unset, every server-side call is throttled and logged
as the Worker's egress address, and `check --deploy` warns
(`ftp_security.W008`), which fails the entrypoint. The visitor's address is read
from `cf-connecting-ip` only, never the visitor-settable `x-real-ip` or
`x-forwarded-for` (`frontend/src/lib/serverApi.ts`). See
[security-standard.md §6](../../freetheplatform/_docs/security-standard.md#6-client-addresses).

## Deploy

The order is: push to `main`, the backend, then the frontend. Pushing deploys
nothing.

```bash
colima start
kamal-ftd deploy
cd frontend
npm run deploy
```

`kamal-ftd deploy` builds the image from the committed lockfile, with
`collectstatic` in the build; the web container's entrypoint runs `migrate` and
`check --deploy --fail-level WARNING` before gunicorn, and kamal-proxy switches
traffic only once `/up` answers. Deploy the frontend only after the backend is
healthy.

## Frontend (Cloudflare Workers)

The Worker is `freethedesk` in Cloudflare account
`29944bbbf55b03e8707b7f95212064f0`, built with the OpenNext adapter
(`@opennextjs/cloudflare`). `www.freethedesk.com.au` and `freethedesk.com.au`
are its Custom Domains; the apex goes to `www` by the zone's Redirect Rule
"apex to www" (308, query kept), and "Always Use HTTPS" sends `http` to `https`
(301). `api.freethedesk.com.au` is the tunnel `ftd-syd-1`'s published
application (to `http://kamal-proxy:80`) since 2026-12-15; before that a
DNS-only CNAME to `webapp-3195844.pythonanywhere.com` (the rollback value).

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
  its id is set.
- **Roll back** to a previous Worker version: dashboard → Workers →
  freethedesk → Deployments, or `npx wrangler rollback`.

## OVH server (Kamal): live since 2026-12-15

Since 2026-12-15, 20:41 AWST, `api.freethedesk.com.au` is this repository as a
container on the OVH server `ftd-syd-1` (Sydney), deployed with Kamal from
this Mac and reached only through the Cloudflare Tunnel `ftd-syd-1`. The
PythonAnywhere web app is disabled but intact, as the rollback until the
account is cancelled. The plan, the
cut-over record and the rollback steps are in
`redesigns/.notes/backend-hosting-runbook.md` (outside this repository).

| File                                  | What it is                                                                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Dockerfile`                          | Python 3.12 slim (Debian trixie), two stages. freetheplatform is fetched with a build secret that never reaches a layer                                 |
| `.dockerignore`                       | Keeps `.env`, the venv, private media and the frontend out, except `frontend/content/` and `frontend/public/logo-mark.png`, which the API reads         |
| `bin/docker-entrypoint`               | In the web container, `migrate` and `check --deploy --fail-level WARNING` before gunicorn; a failure keeps the old container serving                    |
| `config/gunicorn_conf.py`             | 2 workers × 2 threads (`WEB_CONCURRENCY`), 60 s timeout                                                                                                 |
| `config/deploy.yml`                   | Production: `api.freethedesk.com.au`, database `freethedesk` on the `infra-mysql` accessory, volume `freethedesk_private_media` at `/app/private-media` |
| `config/deploy.rehearsal.yml`         | `kamal deploy -d rehearsal`: `api-next.freethedesk.com.au`, its own database and volume, no Mailgun or Twilio credentials                               |
| `.kamal/secrets-common`, `secrets`, … | Lookups only, from Bitwarden Secrets Manager through Kamal's `bitwarden-sm` adapter; no value is ever in the repository                                 |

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
