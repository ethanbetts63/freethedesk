# To do

Open tasks for this repository. Append any you find; delete one once you know it's done.

## Forms ledger: `npm run check` fails on `check:forms`

Added 2026-10-26, still failing 2026-11-11. `frontend/scripts/check-forms.mjs` names `app/seo/payment/complete/VerifyEmailForm.tsx` as in the ledger but rendering no form; remove the row or point it at the file that does. Run `node frontend/scripts/check-forms.mjs` and fix whatever else it names (on 2026-11-04 it also listed `components/layout/SessionLink.tsx` as an unlisted form).

Still failing 2026-11-26, now also naming `app/affiliate-portal/account/page.tsx` and `components/auth/VerifyEmailCodeForm.tsx` as unlisted forms. Because `check` stops at the first failure, two later checks also fail unseen: `check:tokens` (`src/components/dashboard/DateInput.tsx` uses `w-xl`, not a role-named width) and `check:report-styles` (`src/app/seo/sample-report/_styles/report.generated.css` is stale; run `npm run sync:report-styles`).

All three still failing 2026-12-09, unchanged; `check:tokens` now also names `--surface-2` in that stale stylesheet.

## Deploy the growth guarantee (owner)

Added 2026-11-14. The SEO Audit Terms gain section 6, a full refund if Search Console clicks don't grow in the 90 days after three ranking recommendations are made; the terms' version is now `2026-11-14`, and `/seo`, the report email (body 5), the ask under every prospect report and the cost guide all say it. Pull, reload, and rebuild the frontend; no migration. The backend and frontend must go together, or checkout records the new terms while the site still shows the old. Delete this once deployed and `/legal/seo-audit-terms` shows section 6.

## Mark which recommendations are ranking recommendations

Added 2026-11-14. The growth guarantee counts only recommendations meant to improve ranking or clicks in search, not fixes to details, page faults or conversion (terms 6.3), and promises to say which are which on request. Nothing in a report marks them yet. Have the full report label each recommendation (in `../ftp_search`), so a customer can see which three count without asking.

## New offers to match the Perth SEO competition (owner's threads, 2026-11-15)

Started from a comparison of the top Perth SEO firms on 2026-11-15. All of them sell monthly retainers with a free call or free audit as the way in. Keep every thread here until it's shipped or the owner drops it.

1. **Call-back form (the strategy piece).** Built 2026-11-15. The owner tried a timed booking the same day and dropped it. It asks for an email or phone number, plus an optional website and notes, and the owner gets back to them as soon as he can. Each request emails and texts the owner; listed under Calls in the dashboard. It replaced the project enquiry form on /contact, the home page, dealers, the portfolio case studies and the GBP page; /seo has a one-line link to it under the audits. Still to do:
   - rewrite the /seo FAQ "Is a free SEO audit worth anything?" if it reads against the offer to look at a site for free
   - the form's copy is about SEO; the owner is to go over how website and automation work is enquired about (the dealers and portfolio pages show it too)
   - measure requests, how many are reached and how many buy, from the Calls page and its statuses
2. **Google Business Profile optimisation, fixed one-off price.** Built 2026-11-15 at `/google-business-profile-optimisation`, paid once. $650 at launch, $150 from 2026-11-26, set in the dashboard's site settings. The way in is now the call-back form at its foot, not an enquiry. What is left is in the three GBP sections below; drop this line once they are done.
3. **Done-for-you without a retainer.** Fixed bundles such as "Essentials + we make the top 5 fixes" at one price.
4. **Optional monthly tracking.** Rank tracking and a short monthly report, cancel anytime, priced well below rival retainers.
5. **Google Ads optimisation (done-for-you).** Added by the owner. The Complete audit already reads the Ads account; this would do the work. It needs the free call to scope each account. Research rivals' Ads management prices the way the GBP price was researched.
6. **Google rating on the site.** Show "5.0 on Google" (rating only, no review count) in the header and hero, linking to the Google reviews. otterair.com.au is the model. Freethedesk's rating was 5.0 from 3 reviews on 2026-11-15. The badge must stay true, so re-check the rating whenever a review arrives. Don't add AggregateRating markup for our own reviews: Google ignores self-serving review markup for a business.

7. **AI SEO and website migration SEO pages.** Owner's choice 2026-11-16, two of Net Search's ten SEO pages: the others are covered already, or are services freethedesk doesn't sell. What ranks in Perth, Melbourne and Sydney, and where freethedesk can differ, is in `_docs/service-page-research.md`.
   - `/website-migration-seo-perth` built 2026-11-16 on the redesign page's sections. It sells the SEO audits (before a move, and after a drop) and points to redesigns for a move we build. No rival publishes a migration price: decide whether a move with the client's own developer gets a fixed price of its own (redirect map, launch checks, 90 days of Search Console checks), and swap it in as the page's package if so.
   - `/ai-seo-perth` built 2026-11-16 the same way, with the free AI readiness check above the hero. It sells the audits and says we write an llms.txt file "at a fixed price alongside the audit's other fixes"; set that price, or make llms.txt a line of its own, when you decide how it's sold.
   - Check both pages' Search Console impressions about 8 weeks after deploy.

Smaller ideas, not started:

- audits that web designers can resell (wholesale)
- a paid walkthrough call

## Deploy the call-back form and the GBP page (owner)

Added 2026-11-15. Pull, then run `migrate`: core 0030 adds the `gbp` enquiry choice, and seo 0033 adds `SeoCallRequest`. Reload, then rebuild the frontend. The backend goes first: the form posts to `/api/seo/calls/`. The old `/api/project-enquiries/` endpoint is gone, so the old frontend's enquiry form fails until the rebuild. Deploy both together. Check that `ADMIN_NUMBER` is set on the server, because each request texts it. Delete this once deployed, a test request from /contact has emailed and texted you, and you've closed it on the Calls page.

## Deploy the Business Profile price setting (owner)

Added 2026-11-26. Pull on PythonAnywhere, run `migrate` (core 0031 adds `gbp_optimisation_price`, $150) and reload, then tell Claude to push the held frontend commit (the page rebuild). Backend first: every push to main deploys the frontend to Vercel at once, and `/seo` and the Business Profile page refuse to render until the API returns the field. The same reload also brings in the two sample-email wording commits (2026-11-23 and 24). Delete this once the page shows $150 and the dashboard's site settings has a Business Profile optimisation card.

## Business Profile optimisation: decide the guarantee and how it is paid (owner)

Added 2026-11-15. The page says nothing about a refund, because the SEO Audit Terms' guarantee covers audits only and no terms cover this job. Decide whether it carries one (for example, a refund if the work isn't done within a set time, never one tied to rankings), and which terms it is sold under: a section in the Web Development Terms, or terms of its own. Also decide whether the price is invoiced before or after the work, and say so on the call.

## Business Profile optimisation: buy online

Added 2026-11-15. Once the terms exist, sell it the way the website packages are sold: a `PackageOrder.Package` code, `quote_package`, `PackageOrderDialog` and `/order/payment`, priced from `SiteSettings.gbp_optimisation_price` (the admin's, since 2026-11-26). Then the card on the page opens the order dialog instead of scrolling to the call-back form.

## Website sample emails: three held for your word (owner)

Added 2026-11-19 ([`sample-outreach.md`](sample-outreach.md)). Deployed (seo 0035 migrated, app reloaded). Emby
Cabinets (Scott), Sankey Tax and Accounting (Karen) and JSR Massage (Greg, named "Owner" on the site's therapists
page, not in facts.md: check the name) are held; each is emailed by hand only after you say so in chat (the server's
approve and send were retired on 2026-12-13). BennoAir is not held: no owner or contact name anywhere the pipeline
holds; hold it with `--name` and `--source` once one is found. The read API's account cannot see
`seo.SeoSampleReport` until `python manage.py readapi grant-view --username <the read account>` is run on
PythonAnywhere. Delete this once the three are decided.

## Website pages: the three packages (owner)

Added 2026-11-21, updated 2026-12-15.

Since 2026-11-22 a website is sold as three packages by what the site does; since 2026-12-15 (owner) they are
Basic $899, Growth $1,499 and Complete $2,299, lowered from $1,500, $3,000 and $4,500. Each card leads to the
call-back form, not a checkout: on `/website-development`, `/web-design-subiaco` and
`/wordpress-web-design-perth`, which `/website-redesign-perth` now redirects to. The homepage, the dealer and case
study pages, the guide boxes and the two cost guides quote the same figures. Left to do:

- Since 2026-12-15 (owner, matching the sample email) the pages, guides and terms say: every package includes a
  round of changes before launch, and after launch hosting and security updates are $35 a month
  (`WEBSITE_HOSTING_MONTHLY`), with no lock-in contract; changes are hourly work, quoted first. No GST wording:
  the business is not registered for GST (owner, 2026-12-15), so the rule in `_docs/stripe-subscriptions.md`
  stands. The Web Development Terms were brought into line (version 2026-12-15). Open for the owner:
  - The monthly fee in the terms (section 6): when it is billed and how (in advance, by invoice or Stripe), the
    notice period and last month when cancelling, whether a part month is refunded, and whether hosting can
    continue for a site moved elsewhere. None is decided, so the terms say only month to month, no lock-in,
    cancel by email.
  - What a round of changes covers (terms 4.5 and 4.6 keep the old revision rule: it adjusts what was agreed;
    new pages, features or a new direction are extra), and whether 4.4's design direction with two rounds of
    revisions still applies now that a sample site is built before the customer agrees.
  - Whether 10.4's liability cap (the fees paid for the project) and 11.1 (the version accepted applies for the
    whole project) need wording for the ongoing monthly service.
- Move the three prices to `SiteSettings`. They are typed as `WEBSITE_PACKAGE_PRICES` in
  `frontend/src/lib/servicePricing.ts`.
- Decide what becomes of the per-page website packages nothing sells: the backend's `PackageOrderSerializer`
  still takes an order for one, the admin's site settings still hold their page counts and prices, and
  `purchasePackages` keeps them so the payment page can show an order already placed. The web application
  package went with them; `/automation` still sells discovery.
- After the deploy, ask Search Console to index `/wordpress-web-design-perth`, and watch the old address drop
  out. Remove the redirect in `next.config.ts` only once Search Console no longer has it.
- Google Ads (702-260-4011): change the Websites ad to the new Basic price (owner, by hand). It still says
  "Perth Websites From $1,500" and "Three fixed-price packages from $1,500"; since 2026-12-15 both should say
  $899. Change it again whenever the Basic price changes.
- Google Ads sells websites since 2026-11-22: the Websites ad group is on and the SEO one paused. Perth web
  design clicks cost A$14 to A$32 at the top of the page against a A$10 a day budget: read the search terms
  after the first week and decide whether to raise the budget or add a WordPress ad group for
  `/wordpress-web-design-perth`, whose searches had no bids on them.
- `/web-design-subiaco` took the website page's words with its own heading, opening line and two local
  questions, unread by the owner before it went out. Read it.

## Three website guides, unread before they went out (owner)

Added 2026-11-22. `/small-business-seo-perth`, `/how-to-choose-a-web-designer-perth` and
`/website-builder-vs-web-designer-perth` were written from published sources and fact-checked against every
cited page, then published on the owner's word without a read. Read them. Two things date:

- The builder guide quotes Wix, Squarespace and Shopify prices as their Australian pricing pages showed them on
  2026-11-22 (Squarespace's cards also carried a "50% off" badge with no terms, left out), HTTP Archive's
  October 2026 Core Web Vitals pass rates and W3Techs' WordPress share. Reread them when the guide is next
  touched.
- The web designer guide states auDA's licensing rules (approved 2026-06-22) and the ACCC's pages on consumer
  guarantees and unfair contract terms as read on 2026-11-22.

Delete this once read.

## Mail moved to Google Workspace: test it, then point the sample emails at it (owner)

Added 2026-11-23. `freethedesk.com.au` mail now arrives in a Google Workspace mailbox, `ethan@freethedesk.com.au`
(Business Starter, 14-day trial from 2026-11-22), in place of Cloudflare Email Routing, which is switched off and
its four forwarding rules deleted. `hello@` and `admin@` are aliases on that user; a Gmail routing rule
("Catch-all: unknown addresses to ethan@") delivers every other address, `analytics@` included, to the same
inbox. DNS: MX `smtp.google.com` (priority 1), SPF `include:_spf.google.com`, DKIM at `google._domainkey`.
Mailgun on `mail.freethedesk.com.au` is unchanged and still sends receipts and sign-in codes; the server's outreach
emails were retired on 2026-12-13, and the sample emails go by hand from `ethan@`.

- Send one email from a personal account to `ethan@`, `hello@`, `admin@` and `analytics@` and check all four
  arrive. `analytics@` is the one to watch: it is a personal Google account's address and must never be created
  as a Workspace user or alias, and its sign-in codes and Ads notices now arrive through the catch-all.
- Send the same sample email to a Gmail and an Outlook inbox that have never had mail from freethedesk, once
  through the pipeline (Mailgun) and once by hand from `ethan@`, and compare where each lands.
- Choose the plan before the trial ends: the pricing page defaulted to the yearly commitment (A$9.90 a user a
  month); the flexible plan is A$11.80.
- Google's daily DMARC reports to `hello@` now land in the inbox; filter them or point `rua` at another address.

## Three tests fail locally, not from the open log (found 2026-11-23)

- `core/tests/test_serializer_bounds.py::test_no_writable_string_field_is_unbounded`: three serializer fields with
  no ceiling (`SampleHoldSerializer.project` and `.email`, `SampleUploadSerializer.project`; the two prospect ones
  went with the prospect reports on 2026-12-13).
- `core/tests/view_tests/test_package_order_view.py::test_a_website_order_records_the_admin_price_and_half_due_now`:
  expects the staff alert at `staff@example.com` and gets the address in the local `.env`. So does
  `payments/tests/view_tests/test_stripe_webhook_view.py::test_a_paid_package_order_is_marked_paid_and_everyone_is_told`
  (seen 2026-12-13).

## Industry SEO pages retired: watch the old addresses drop out (owner)

Added 2026-12-06. `/seo/tradies`, `/seo/builders`, `/seo/health-clinics`, `/seo/professional-services` and
`/seo/dealerships` are gone, and each address redirects to `/seo` (`frontend/next.config.ts`). They were copies of
/seo in each trade's words, and the owner dropped the thread that built them (2026-11-15). In their first week in
Search Console (16 to 22 November), 89 of their 97 showings were for /seo's own searches: for "seo audit perth",
`/seo/professional-services` was shown 33 times and /seo 20.

- A few weeks after the deploy, read "seo audit perth" by page in Search Console: /seo should be the only page
  shown.
- Remove the five redirects only once Search Console no longer has the old addresses.

## Bloomprint's growth figures: re-read before they are used again

Added 2026-11-16 under the industry SEO pages, kept when they went (2026-12-06). `/ai-seo-perth` quotes
`BLOOMPRINT_GROWTH` (`frontend/src/lib/caseStudies.ts`: +150%, the month to 15 November against the month before).
Its counts are small, so re-read Search Console before the figure is used again. The "68% in three months" on
`/portfolio/bloomprint` couldn't be reproduced from the stored series (it starts 2 August 2026); confirm or replace
it.

## Tradie web design page: what follows it (owner)

Added 2026-12-06. `/tradie-web-design-perth` is the website page's layout in a tradie's words, aimed at "tradie web
design perth". Read on 2026-12-06, that search had four advertisers, and two sites on its first page that looked
about five months old (CatalystHub and Enkindle). The page is linked from the Websites menu, the footer, the related
cards of `/website-development` and `/web-design-subiaco`, and a sentence in three guides.

- Pull the backend on PythonAnywhere: the footer of the website samples' reports (`seo/utils/report_page.py`)
  gains the page's link.
- Google Ads (702-260-4011), Websites ad group: pause the eight Perth-wide keywords, add "tradie web design perth",
  "tradie websites perth", "tradie website design" and "websites for tradies" as phrase keywords, and point the ad
  at the page. The budget stays at A$10 a day. Read the search terms and the call-back requests on 2026-12-20.
- Business Profile: decide whether the primary category becomes Website designer, with "Tradie website design"
  as a service.
- The sample email to trades could link the page. Its wording changes only on the owner's word.
- Read where the page sits for "tradie web design perth" in Search Console around 2027-01-17. Indexing was requested
  on 2026-12-06, the day it went live. The Subiaco page took about five weeks to reach page two.
- The page gives no build time, because no page of ours states one. Give a figure and it becomes a question there.
- The page claims no trade client: its case study is Scooter Shop's and says so. Replace it with the first tradie
  site once one is live.
- Before-and-after crops of the redesigns sent to trades were left out: the website page's layout has no place for
  them.

## Four suburb pages: what follows them (owner)

Added 2026-12-06. `/web-design-kingsley`, `/web-design-mirrabooka`, `/web-design-inglewood` and
`/web-design-noranda` are the website page's layout, each written for its own suburb. They were chosen from 28
northern suburbs whose "web design <suburb>" results pages were read on 2026-12-06: Kingsley's first page had one
page written for the suburb, the other three had two, and Joondalup's had eight. Web Wizards and The Web Shop hold
those places with pages that share half or more of their wording between suburbs. How often people make these
searches is not known: Google completes only "web design joondalup", and no Keyword Planner reading was taken.

The four link to each other from a question and their related cards, and every page links to them from the
footer's new "Suburbs" column, which also holds Subiaco.

- Pull the backend on PythonAnywhere: the footer of the website samples' reports (`seo/utils/report_page.py`)
  gains the suburb column.
- Read where each page sits for "web design <suburb>" in Search Console around 2027-01-17. Google indexed all four
  on 2026-12-07 with no request made, finding them through the links between them. The Subiaco page took about
  five weeks to reach page two.
- A Keyword Planner reading for the four searches would say whether anyone makes them.
- The pages have no photo of their suburb, only the site's drawings. Jetblok, the newest site that ranks for these
  searches, uses a local photo. One each of Kingsley Village, The Square, Beaufort Street and Hawaiian's Noranda
  would do the same here.
- Each page states local facts checked on 2026-12-06; the sources are at the top of its copy. Two can date: The
  Square's "more than 100 stores" and the "more than a dozen" bus routes at Mirrabooka bus station.
- No page claims a client in its suburb: the case study is Scooter Shop's and says so. Replace it with a local
  site once one is live.
- Ballajura is next on the list, with two pages aimed at it. Butler was left out: its name brings in unrelated
  results.

## Website redesign plugin page: what follows it (owner)

Added 2026-12-09. `/b2c-seo-website-builder` (until 2026-12-11 `/seo-website-redesign`, which now redirects to it)
is the page for the open-source Claude Code plugin, laid out the way plugin
and developer-tool pages are: the install command first, then what it does, the evidence, how it works, how to
start, the made-up example business, what it reads and where it goes, what it isn't, questions and support. It is
linked from the footer's Explore column on every page, and listed in `llms.txt`. Its facts were read from the
plugin's repository on 2026-12-09; the files are named at the top of its `_lib/copy.ts`.

- The plugin's GitHub repository was private on 2026-12-09, and its `.claude-plugin/marketplace.json` and the
  README's install section were not pushed. Until both are, the page's GitHub links answer 404 and its install
  command fails.
- In the plugin: set `homepage` in `.claude-plugin/plugin.json` to `https://www.freethedesk.com.au/b2c-seo-website-builder`,
  and say in the README what a run needs: Node.js 22 or later (`template/scripts/chrome.mjs` uses Node's built-in
  WebSocket) and Google Chrome. Its README also says the usage hook "reads only those figures"; it also reads an
  agent's opening prompt to find the project folder, though it records only the figures.
- The footer of the website samples' reports (`seo/utils/report_page.py`, `_EXPLORE`) does not carry the link:
  whether prospects see a free redesign tool is the owner's call.
- Request indexing of `/b2c-seo-website-builder` in Search Console once the repository is public, and inspect
  `/seo-website-redesign` there for the redirect (2026-12-11).
- Read the page again when the plugin changes: the Openverse stock search (no step runs it yet), the new-site mode
  and the legal pass (neither run on a real business yet) and the requirements are the lines most likely to date.

## Cloudflare move: what follows it (found 2026-12-15)

The frontend moved from Vercel to Cloudflare Workers on 2026-12-15 (`_docs/deployment.md`).

1. **Retire Vercel: done 2026-12-15 (owner moved it up from 2026-12-22).** The Vercel project `freethedesk` had its two domains (`www.freethedesk.com.au`, `freethedesk.com.au`) removed and was then deleted. Its environment variables went with it: `FTP_PROXY_SECRET`, `GH_TOKEN`, `DJANGO_API_URL`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` (Production only). Of those, two were secrets: `FTP_PROXY_SECRET` (the same value is on the Worker and PythonAnywhere, so it was not rotated) and `GH_TOKEN` (not revoked: the other Vercel projects likely use the same token to install the private freetheplatform package). No Stripe secret was on Vercel. In the repo: `@vercel/analytics`, `@vercel/speed-insights`, `vercel.json`, `scripts/vercel-install.sh`, `src/lib/deploy.ts`, the Vercel branches in `next.config.ts`, `layout.tsx` and `serverApi.ts`, and `DEPLOY_HOST` are gone; the privacy policy and PII inventory name Cloudflare in Vercel's place. **Still to carry into `../freetheplatform`:** the registry's `baseline-drift.mjs` pins `@vercel/analytics` in every repo, so the other repos' `check:baseline` fail until its row is scoped to allbikes, bloomprint and splitcart as freethedesk's copy now is; and the next tooling sync must not copy `vercel-install.sh` back here.
2. **Registry copies changed locally.** `src/lib/articles.ts` and `src/lib/guideView.ts` read the guides bundled at build time (`import.meta.glob`), not from disk, since a Worker has no file system; each says so in its header. Carry the change into `../freetheplatform`'s registry, or the next sync undoes it and the guides vanish on Cloudflare.
3. **Visitor address in the shared package.** `clientIpFrom` in `@freetheplatform/web-security` trusts `x-real-ip`, then the first `x-forwarded-for` entry, as Vercel sets them; on Cloudflare a visitor can send those headers themselves. FreeTheDesk's `src/lib/serverApi.ts` reads only `cf-connecting-ip` instead. Any other site that moves to Cloudflare needs the same rule; best placed in the shared package, chosen by a deploy setting, never by which headers arrive.
4. **Headers on a few Worker responses.** Redirects made by `next.config.ts`, `/_next/image` and the `/api/*` proxy lack the site headers (HSTS, `X-Frame-Options`, `nosniff`, Referrer-Policy, Permissions-Policy) that Vercel added to them. Pages and static files have them. Add them with a Cloudflare Transform Rule (response headers) or in the Worker, if wanted.

## Backend move to the OVH server: what follows the prep (found 2026-12-15)

Live on the OVH server since 2026-12-15, 20:41 AWST (`_docs/deployment.md`, "OVH server (Kamal): live since 2026-12-15").

1. **Move the two middlewares into `../freetheplatform`.** `UpCheckMiddleware` and `CloudflareClientMiddleware` (`core/utils/middleware.py`) and the `core.W001`/`core.W002` check are site-neutral; the runbook planned them as freetheplatform v0.42.0. They live here because that needs a tag and a push. Move them when the second site (bloomprint) moves, and update `security-standard.md` §6 and `deployment-standard.md` then.
2. **Two tests already failing at `666a22e`, before this work** (the third, the serializer bounds, was fixed on 2026-12-16): `test_package_order_view.py::test_a_website_order_records_the_admin_price_and_half_due_now` and `test_stripe_webhook_view.py::test_a_paid_package_order_is_marked_paid_and_everyone_is_told` (the staff email goes to the `ADMIN_EMAIL` in the local `.env`, not the test's `staff@example.com`).
3. **Production secrets: done 2026-12-15.** Copied from PythonAnywhere's .env into `FREETHEDESK_*` by `../ftd-infra/bin/pa-env-to-bws` (names only shown). PythonAnywhere set no `DEFAULT_FROM_EMAIL`, so the settings default runs on both. `SECRET_KEY` was replaced with a new 64-character value: PythonAnywhere's failed `check --deploy` (`security.W009`).
4. **Twilio is not configured** (no `TWILIO_*` on PythonAnywhere either), so SMS is off in production and the four names are out of `config/deploy.yml` and `.kamal/secrets`. Add them back, with the `FREETHEDESK_TWILIO_*` secrets, when SMS is wanted.
5. **Worker placement:** `frontend/wrangler.jsonc` still has `aws:us-east-1`, chosen to sit beside PythonAnywhere. The API is now in Sydney; move it to `aws:ap-southeast-2` (commit, push, `npm run deploy`).
6. **The visitor's address on the `/api/*` rewrites:** Django sees the Worker's egress address there (as it did on PythonAnywhere), so every browser login shares one throttle bucket. Spoofed headers don't get through. The fix is for the Worker to send the verified `X-FTP-Client-IP` on those requests too, as Server Actions do.
7. **After the two-week rollback window (from 2026-12-29):** remove the server's migration key from PythonAnywhere's `~/.ssh/authorized_keys`; delete the PythonAnywhere web app and database once the owner agrees; `kamal remove -d rehearsal` with its database and volume when no longer wanted.

## Sample counts: deploy, backfill, privacy wording (2026-12-16)

The hand-sent date (`POST /api/seo/samples/sent/`), the owner's mark (`ftd_owner`, `/api/seo/samples/ignore-me/`) and visitor IDs (`ftd_visitor`, migration `seo` 0038) are on main, not live: a push deploys nothing.

1. **Deploy** the backend (`_docs/deployment.md`, OVH): the entrypoint runs the migration. No frontend deploy needed.
2. **Backfill**, once live: from `../ftp_search`, `.venv/bin/python -I _samples/tools/outreach/outreach.py backfill-sent`, then `sync`.
3. **Mark each browser**: open `https://www.freethedesk.com.au/api/seo/samples/ignore-me/` once in each Chrome profile and on the phone, signed in to the dashboard.
4. **Privacy policy §10** (`frontend/content/legal/privacy-policy.md`) names the three third-party analytics tools and "essential cookies for login, security and preferences", but not the first-party `ftd_visitor` cookie that counts who opens a sample report or visits a sample redesign. The owner to decide the wording; not edited by an agent.

## Preview addresses are guessable (noted 2026-12-16, owner: fix later, not now)

A sample's report link carries a random token (`/reports/legan-painting-rvx5j5hf72`), but its redesign does not:
`https://previews.freethedesk.com.au/legan-painting/` is the business's name, so anyone can guess another business's
preview. The owner wants the previews given an unguessable part too, at some point. Touches the publish to R2
(`../ftp_search/_samples/tools/publish/publish.py`), `SeoSampleReport.demo_url`, the visit counter's folder match
(`SeoSampleVisitView`) and every link already emailed (those must keep working).

## GBP audits hosted at /gbp-report/: deploy (2026-12-18)

Built 2026-12-18 ([`sample-outreach.md`](sample-outreach.md#google-business-profile-audits-owner-2026-12-18)), not
yet live. In order: deploy the backend (migration `seo` 0039 makes `SeoGbpReport` and `SeoGbpOpen`), then the frontend
(`npm run deploy` in `frontend/`: the `/gbp-report/:key` rewrite in `next.config.ts`). Then from `../ftp_search`:
`.venv/bin/python -I _samples/tools/publish/publish.py --gbp <audit>`, and open the link once in a browser carrying the
owner's mark to check it. The read API cannot see `seo.SeoGbpReport` until `readapi grant-view` is run for it, if wanted.
