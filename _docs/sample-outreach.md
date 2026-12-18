# Website sample outreach

Built 2026-11-19. A website sample (a prospect's whole site rebuilt as a demo, `../ftp_search/_samples/`) has a
companion report at `freethedesk.com.au/reports/<business>-<token>`, a `SeoSampleReport` row served by
`SeoReportPageView` (`seo/views/reports.py`). Every report the site serves at `/reports/` is one: a plugin preview's
(`_prospect/tools/preview/render_companion.py --upload`) and a full build's (`_samples/tools/publish/publish.py`)
alike, both through `POST /api/seo/samples/`. This is the email that sends that link. The server holds the contact and
answers the email as it would go; the owner sends it by hand. Only freethedesk's own samples are emailed; Support
Perth's are never held.

Until 2026-12-13 the server also approved and sent the email, and its follow-up, from the hourly
`send_affiliate_outreach` run. That was retired with the prospect report emails and the podcast pitches (owner,
2026-12-13): samples go by hand. The prospect reports' own `/reports/` pages went at the same time; their links 404.

## Decisions (owner, 2026-11-19, as changed since)

- **One subject, one body, the owner's words.** Subject `An interactive upgrade of www.{domain}` (the owner's trial
  from 2026-12-13); the body below. The pipeline's copy is `../ftp_search/_samples/outreach/email.md`, which the
  owner sends from with the report's comparison picture pasted in; the server holds the same text, without the
  picture, in `seo/utils/sample_sending.py` (`SUBJECT`, `BODY`) and answers it at hold. Change both together.
- **Sent by hand** from the Workspace mailbox (`ethan@freethedesk.com.au`, since 2026-11-23), typed in Gmail's normal
  mode with no formatting. Gmail's "plain text mode" breaks every line at about 75 characters, so the email reads as
  a narrow column (owner, 2026-11-23). Nothing is sent unless the owner says so in chat.
- **The four titles** are the report's first four change cards in the order the report shows them (`companion.py`
  sorts by each card's first kind, UX first), sent by the pipeline at hold time and kept on the row.
- **One first email per business.** A hold is refused for an address or domain another held sample has, or for an
  address the retired prospect report emails (or the note after their call) went to, as the message log records
  (`message_type` `seo_prospect.*` or `seo_followup`). The hold view checks it: production's MySQL does not build the
  conditional unique constraint on `email` (`models.W036`). The suppression list applies at hold. The pipeline's
  own check (`outreach.py hold`) reads the whole message log through the read API as well.
- **A "no thanks" reply** is honoured by suppressing the address from the dashboard's Messages page.

## The body

As the server holds it; the hand-sent copy adds the report's picture under the two links.

```
Hi {first_name},

My name's Ethan Betts. I'm from Perth. I've rebuilt your website to look, rank and load better. I've hosted it on the links below so you can take a look. There's obviously no obligation but if you like it I'd love to talk to you about it.

Click through the interactive redesign here: {demo}
You can read an explanation of the changes here: {link}

The explanation report goes through every change: what your site does now, what the redesign does instead, and why it matters to your customers or to Google. A few of them:

1. {title}
2. {title}
3. {title}
4. {title}

What it costs: this site is $899 to put live, which includes a round of changes so that it meets your standards and preferences. After that it's $35 a month for hosting and security updates, with no lock-in contract. Online shops and booking systems are extra and quoted upfront. The site and domain stay in your name.

If you want to go through it first, my number is below. I can explain any part of it. Reply 'no thanks' and I won't email again.

Ethan Betts
Director, freethedesk
0423 853 830
www.freethedesk.com.au
```

## The outreach fields on `SeoSampleReport`

The email's state lives on the sample's own row (migration `seo` 0035): the row already owns the link, the page and
its opens.

| Field                                          | Notes                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| `contact_name`, `first_name`, `email`, `phone` | from the hold; never made up. Only `email` is required: with no name the greeting is "Hi there" (owner, 2026-11-19) |
| `email_source`                                 | where the address and name came from                                     |
| `domain`                                       | the subject's; the hold sets it, `publish.py` sends the same             |
| `titles`                                       | the first four change titles                                             |
| `page_sha256`                                  | the page as last uploaded; the hold answers it                           |
| `held_at`                                      | null: not for email                                                      |
| `sent_at`                                      | when the email went: the retired server send's time, or for a hand-sent sample the time `outreach.py sent` posts to `/sent/` (since 2026-12-16; older ones backfilled) |
| `approved_at`, `follow_up_queued_at`, `followed_up_at`, `excluded_reason` | what the retired server send recorded, kept as history; nothing sets them now |

## Opens and visits (owner, 2026-11-23; people since 2026-12-16)

A sample logs who looked (`seo/utils/report_opens.py`): one `SeoSampleOpen` row (a `ReportOpen`) for each open,
previews and crawlers marked `likely_bot`, no address kept. The counts take people only (not `likely_bot`), and only
from `sent_at` on (`report_opens.counted`).

- **The report** (`kind` `page`): each open of `/reports/<business>-<token>`, with the link's `?s=` as its source
  (`text` on the call brief's link).
- **The redesign** (`kind` `demo`): each visit to the demo on the samples site. Every page `publish.py` puts there
  carries one tag for the site's `/visit.js`, which posts the demo's folder and the link's `?s=` to
  `POST /api/seo/samples/visit/` once per browser tab. The tag is added at publish, not in the demo, so a frozen demo
  counts and a handed-off one (Support Perth's) never does. The email's own two links carry no `?s=` (a plain-text
  email shows the whole address), so an open or a visit with no source is the email's or its follow-up's. The post
  goes to `www.freethedesk.com.au/api/...` (which the site proxies) from `previews.freethedesk.com.au`, the same site,
  so it carries the site's cookies and its answer can set them; no CORS is opened. The report's "Open the redesign"
  button links with `?s=report`.
- **The owner is never logged.** No row for a browser signed in to the dashboard as staff, or carrying the owner's
  mark: `ftd_owner`, a signed cookie (two years, renewed on each use) that a staff browser gets at its next open or
  visit, or by opening `https://www.freethedesk.com.au/api/seo/samples/ignore-me/` once while signed in (a plain
  page confirms; not signed in, it refuses). Do it once in each browser and Chrome profile the owner or his agents
  use, and on his phone. Never by address: a VPN changes it.
- **People, not only opens.** Any other browser gets `ftd_visitor`, a random ID (two years, nothing else in it), at
  its first open or visit; each row keeps it in `visitor`. One person is one ID across the report and the redesign.
  Rows from before 2026-12-16 have none: they count as opens and visits, never as people.
- **Reading them.** `GET /api/seo/samples/status/` (the shared secret) lists every sample with `opens`,
  `last_opened_at`, `demo_visits`, `last_visited_at`, and the people: `people` (distinct IDs), `report_people`,
  `redesign_people`, `people_both` (did both), and `opens_no_id` and `visits_no_id` (the rows before the ID).
  `outreach.py sync` keeps them in the outbox and `todo` shows them on each sent sample, as "2 people, 5 opens; 1
  visited the redesign".
- **Before 2026-12-16** a hand-sent sample had no server `sent_at`, so it counted nothing, and the owner's other
  browsers and the pipeline's own looks counted as people. `outreach.py backfill-sent` posted the outbox's hand-sent
  dates; the rows logged before the mark stay as they are.

Until 2026-11-23 a sample kept one running total from publication on. Migration `seo` 0036 turned each total's last
open into one row, the only open whose time was known, and dropped the total.

## Endpoints (shared secret, `X-Internal-API-Key`)

- `POST /api/seo/samples/`: the report page from the pipeline's publish. A new project gets a row and a link; a
  project already here has its page replaced and keeps its link.
- `POST /api/seo/samples/hold/`: `project`, `email`, `first_name`, `contact_name`, `phone`, `email_source`, `domain`,
  `titles` (at least four). Answers the subject and body as they would go, and the page's `page_sha256`. 404 for a
  project not published; 409 for `already_sent`, `already_known` (with `field`) or `suppressed`. Holding again
  replaces the details.
- `POST /api/seo/samples/sent/`: `project`, `sent_at` (ISO time), from `outreach.py sent` and `backfill-sent`.
  Sets the row's `sent_at` if it has none (`set`); the same time again is `unchanged`; another time is 409
  `already_sent`, the server's kept. 404 for a project not published; 400 for a time in the future.
- `GET /api/seo/samples/status/`: every sample's opens, redesign visits and people since its email went.

One endpoint is public, with its own throttle scope (`sample-visit`): `POST /api/seo/samples/visit/`, form fields
`demo` (the redesign's folder, letters, digits and hyphens) and `s`. 204 when logged or the owner's own; 400 for a
`demo` that is not a folder name; 404 for one no sample has.

`GET /api/seo/samples/ignore-me/` (throttle `report`) takes the staff sign-in, not the secret: it sets the owner's
mark and answers a plain page; 403 for a browser neither signed in as staff nor already marked.

## Google Business Profile audits (owner, 2026-12-18)

A business's Google Business Profile audit (the plugin's audit-gbp, `../redesigns/gbp-audit/<audit>/report.html`, the
audit being the domain with dots as hyphens) is hosted exactly as a sample's report is: "copy exactly what the website
reports have done" (owner). One `SeoGbpReport` row each (`seo/models/gbp_report.py`), on the same abstract base as
`SeoSampleReport` (`HostedReport`: project, business, domain, the page, its hash, the link token, `sent_at`), served at
`freethedesk.com.au/gbp-report/<business>-<token>` (`/api/seo/g/<key>/`, `SeoGbpReportPageView`, the same view as
`/reports/`). The same noindex header and meta, no caching, the site's strip (without a button: there is no redesign)
and footer added as it is served; the file is stored as uploaded. Each open is a `SeoGbpOpen` row, logged by the same
`record_open` (the owner's mark, visitor IDs, previews marked) and counted the same way, from its own `sent_at`.

- `POST /api/seo/gbp-reports/` (the secret): `project`, `business`, `domain`, `report_html`. As `/api/seo/samples/`
  without `demo_url`: a new audit gets a link, a known one has its page replaced and keeps it. From
  `../ftp_search/_samples/tools/publish/publish.py --gbp <audit>`, which puts the link on the business's outbox row
  (matched by domain) as `gbp_link`.
- `POST /api/seo/gbp-reports/sent/` (the secret): `project` (the audit), `sent_at`. As `/api/seo/samples/sent/`. From
  `outreach.py sent <project> --gbp` when the owner sends the audit's link by hand.
- `GET /api/seo/gbp-reports/status/` (the secret): every audit's `opens`, `last_opened_at`, `people` and
  `opens_no_id` since its link went. `outreach.py sync` keeps them on the row as `gbp_opens` and so on; `todo` shows
  them.

No hold: the audit's email is written by hand. Tests: `seo/tests/view_tests/test_gbp_report_views.py`.

## The pipeline side

`../ftp_search/_samples/tools/outreach/outreach.py`: `hold`, `email` (the hand-sent email's words and picture),
`sent` (also posts the time to `/sent/`), `backfill-sent`, `called`, `replied`, `sync`, `todo` and `brief` (the one-page call brief,
`_samples/projects/<project>/call_brief.pdf`). Its docstring says where the contact comes from. Its `approve`,
`unapprove` and `follow-up` post to endpoints retired on 2026-12-13 and are refused with 404. The outreach agent's
prompt is `_samples/prompts/10_outreach.md`.

Tests: `seo/tests/view_tests/test_sample_outreach.py`; the page, opens, visits, the owner's mark, people and the
hand-sent date in `test_sample_report_views.py`.
