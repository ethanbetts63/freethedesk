# Podcast affiliate candidates

Agreed 2026-10-25, built 2026-10-26. Find small podcasts with a published
contact address, write one true line about each show by hand, and upload the
lot to the server's prospect table, as candidates for the affiliate program
([`affiliate-program.md`](affiliate-program.md)).

**The pitching was retired on 2026-12-13 (owner).** Until then an hourly cron
(`send_affiliate_outreach`) emailed each high-fit row once from a separate
Mailgun domain, with an unsubscribe page at `/unsubscribe/<token>`, a sign-up
receiver that linked a host who joined, and an Outreach page in the dashboard.
About 108 hosts were pitched between 26 and 30 October 2026, with no reply and
three spam complaints. The pitches, their templates, the cron, the unsubscribe
page and the Outreach page are gone; the emails themselves are still in the
message log (`message_type` `podcast_pitch.a`, `.b`, `.c`), and every address
that unsubscribed or complained stays on messaging's suppression list.

What is kept, so the pitching can be tried again: the scraper, the writing
prompt, the upload and the `PodcastProspect` table with all its rows. The table
keeps its pitch fields (`version`, `pitched_at`, `reply`, `affiliate`,
`excluded_reason`) as they were rather than being migrated. A new pitch would
need a sender, templates, an unsubscribe link (the Spam Act's) and a page to
read the replies; the retired versions are in git history before 2026-12-13.

It began as Bloomprint's podcast pipeline (`bloomprint/marketing`) with the
parts that hurt taken out, and splitcart's local-to-server upload shape
(`splitcart/pipeline`) for the handoff.

## Where it lives

The `affiliates` app, beside the accounts, codes and commissions: the
`PodcastProspect` model, `utils/scraper.py`, `utils/prospects.py`, the
`scrape_podcasts` and `upload_prospects` commands, and `outreach_urls.py` (the
upload route), which config mounts beside the app's own `urls.py`.

Local data files live in `affiliates/data/`: `podcasts.jsonl` (the queue being
prepared, gitignored), `archive/` (uploaded lines, gitignored),
`searched_terms.json` and `searched_feeds.json` (the cursor, committed).
The one prompt that runs it is `affiliates/outreach_instructions.md`.

## Stage 1 — Prospect table

**Model** `affiliates/models/podcast_prospect.py`, `PodcastProspect`:

| Field                                                | Type                                        | Notes                                                                                                                                  |
| ---------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `email`                                              | `EmailField(unique)`                        | Lowercased on upload. One row per address, however many shows share it                                                                 |
| `email_source`                                       | `URLField`                                  | The RSS feed URL the address was published in                                                                                          |
| `podcast_name`, `host_name`                          | `CharField`                                 | `host_name` blank means the template says "there"                                                                                      |
| `first_name`                                         | `CharField(blank)`                          | Derived from `host_name` on upload when it looks like a person's name, else blank                                                      |
| `website`, `apple_url`                               | `URLField(blank)`                           |                                                                                                                                        |
| `genre`                                              | `CharField(blank)`                          | iTunes primary genre                                                                                                                   |
| `episode_count`                                      | `PositiveIntegerField`                      | At scrape time                                                                                                                         |
| `latest_episode_title`, `latest_episode_description` | `CharField`, `TextField`                    | What the opener was written from                                                                                                       |
| `last_release_date`                                  | `DateField(null)`                           |                                                                                                                                        |
| `opener`                                             | `TextField(blank)`                          | The one hand-written line. Blank is allowed                                                                                            |
| `relevance`                                          | `CharField(choices high/medium/low, blank)` | The writer's guess at how well an SEO audit fits the audience. Since 2026-10-30 only `high` is uploaded                                |
| `version`                                            | `CharField(choices a/b/c)`                  | The pitch template. Still assigned on upload by rotation between A and C (`utils/prospects.py`), so a row is ready if pitching returns |
| `pitched_at`                                         | `DateTimeField(null)`                       | Set by the retired cron's claim before its send. Null means never pitched                                                              |
| `reply`                                              | `CharField(choices none/positive/negative)` | Was set by hand on the retired Outreach page                                                                                           |
| `affiliate`                                          | `FK(affiliates.Affiliate, null, SET_NULL)`  | The affiliate account that matched this address, linked by the retired sign-up receiver                                                |
| `excluded_reason`                                    | `TextField(blank)`                          | Was set by hand, or by the retired cron for medium and low rows                                                                        |
| `scraped_on`                                         | `DateField`                                 | From the uploaded entry                                                                                                                |
| `created_at`, `updated_at`                           |                                             |                                                                                                                                        |

The message log holds what each pitched row was sent (`related=prospect`,
`message_type="podcast_pitch.<version>"`). The rows are read in the Django
admin (development only) or through the read API once granted.

## Stage 2 — Scrape and write, locally

**Command** `scrape_podcasts --batch N [--terms ...]`. A port
of `bloomprint/marketing/utils/scraper.py` with the same filters and the same
term-by-term loop, writing to `affiliates/data/podcasts.jsonl`. `--terms`
searches the words given ("small business", "tradie") instead of walking the
alphabet, since only high-fit shows are wanted (2026-10-30); it records the
feeds it tried but leaves the walk's cursor alone. Changes:

- The cursor files are JSON, not Python modules loaded with `exec`.
- No `planned_emails` file. The server is the dedupe, at upload (stage 3). The
  scraper only dedupes within the local queue and the feeds already tried.
- Each entry carries `scraped_on`, an empty `opener` and an empty `relevance`;
  no `subject`, `custom_intro` or `country`.

**Writing** is Phase 2 of `affiliates/outreach_instructions.md`, the one prompt
that runs scrape, write and upload in a single session (decided 2026-10-26: no
batches of ten, no subagents). The rules are Bloomprint's `ai_instructions.md`
with the subject removed: "I just listened to...", name the episode naturally,
react to one thing in its description, short and casual (the plan's "never
claim to have listened" was reversed the same day). `promote` is not needed: an
entry is ready when it has been
looked at, and a blank opener is a valid outcome, so the upload takes the whole
file.

## Stage 3 — Upload

The splitcart shape, JSON instead of gzipped files, because the server has a
table to write into and no reason to stage files in an inbox.

**Settings** `INTERNAL_API_KEY`, `API_SERVER_URL`, `DEV_API_SERVER_URL`
(default `http://127.0.0.1:8010`, the port the frontend expects Django on), all
from the environment. `INTERNAL_API_KEY` is set on both machines.

**Command** `upload_prospects [--dev] [--count N]`.
Reads `podcasts.jsonl`, posts in batches of 50 to the endpoint with the
`X-Internal-API-Key` header and a timeout, moves accepted lines to
`archive/<date>.jsonl`, leaves rejected lines in the queue and prints the
server's counts: created, already known, suppressed, invalid.

**Endpoint** `POST /api/outreach/upload/`, `affiliates/views/prospect_upload.py`:

- Permission `IsInternalApiRequest`, comparing the header to the setting with
  `hmac.compare_digest`, denying when the setting is unset.
- Throttle scope `internal`, a load limit, say `120/hour`.
- A serializer with `freetheplatform.security.bounds` fields and a batch cap of
  50 entries, so the request stays inside `DATA_UPLOAD_MAX_MEMORY_SIZE`.
- Per entry: lowercase the email; skip it if a prospect with that email exists
  (`already_known`) or messaging's `is_suppressed(email)` is true
  (`suppressed`); otherwise create it, assigning `version` by rotation. Nothing
  is updated: a prospect's row belongs to the server once it exists.

The local command uploads only entries rated `high` (owner, 2026-10-30). Medium and low go to `archive/<date>-set-aside.jsonl`
unsent, opener and all, and unrated entries stay in the queue.

Run `.\scripts\check-security.ps1` after: the route needs its scope and the
new setting must not trip a deploy check.

## Running it

Locally, from the repository root, with `INTERNAL_API_KEY` and `API_SERVER_URL`
in `.env`:

Hand `affiliates/outreach_instructions.md` to a Claude session, with a target
if 50 is not the number. It scrapes the shortfall, writes every opener by hand,
checks the file, uploads, and commits the cursor. The commands it runs:

```powershell
py manage.py scrape_podcasts --batch 50        # appends to affiliates/data/podcasts.jsonl
py manage.py upload_prospects --dev            # to the local Django server on :8010
py manage.py upload_prospects                  # to production; accepted lines move to data/archive/
```

The cursor files `affiliates/data/searched_terms.json` and `searched_feeds.json`
change with every scrape and are committed; the queue and archive are not.
Nothing is emailed: an uploaded row waits in the table.

## As built

- **Episode descriptions are entity-decoded** (`&amp;` becomes `&`) as well
  as stripped of tags, since the opener is written from them. Bloomprint's
  scraper did not.
- **`first_name`** is taken from `host_name` only when it is one to three
  words, none of them a show or company word (podcast, media, network, team,
  the, and so on), and the first is alphabetic. Anything else is blank.
- **The upload endpoint** has no authentication class at all; the shared
  secret, compared in constant time, is the whole credential. Fifty entries a
  request, each validated on its own so one bad line is reported and the rest
  are taken.

## Tests

`affiliates/tests/command_tests/test_scrape_podcasts.py`,
`test_upload_prospects.py`, `util_tests/test_scraper.py` and
`view_tests/test_upload_view.py`.
