# Deployment

How every site deploys, backend and frontend, is in
[`freetheplatform/_docs/deployment-standard.md`](../../freetheplatform/_docs/deployment-standard.md). This is only what
differs here.

- **Addresses.** `www.freethedesk.com.au` and the bare domain are the Worker's Custom Domains, set in the Cloudflare
  dashboard, not in `wrangler.jsonc`. The zone's Redirect Rule "apex to www" sends the bare domain to `www` (308, query
  kept), so anything that doesn't follow redirects, such as a Stripe webhook, must use `www` or `api`.
- **A legal document needs both deploys, backend first.** The API publishes `frontend/content/legal/*.md` from the copy in
  its own image, and the pages show the copy built into the Worker. Give it a new `VERSION` in `FTP_AGREEMENTS`
  (`config/settings.py`), or the backend's deploy check refuses it (`ftp_agreements.E005`).
- **`SITE_ENV=production`** (`frontend/wrangler.jsonc`) is what turns Clarity on. GA loads wherever its id is set.
- **No cron role.** Nothing runs on a schedule, `send_due_messages` included, so a message left queued by a crash stays
  queued until staff resend it.
