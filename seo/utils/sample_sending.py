"""The sample email as the hold answers it: a website sample's companion report link (owner, 2026-11-19).

One subject and one body, composed from the row: the first name, the domain, the report's first four change titles and
the report's link. The pipeline holds the row (``POST /api/seo/samples/hold/``) and is answered the subject and body as
they would go. The server sends nothing: the owner sends the email by hand (the server's approve, hourly send and
follow-up were retired on 2026-12-13). The pipeline's own copy of the email is
``../ftp_search/_samples/outreach/email.md``. See ``_docs/sample-outreach.md``.
"""

from ..models import SeoSampleReport
from .sample_links import sample_link

#: How many change titles the email lists: the report's first four cards, in the order it shows them.
TITLES_SHOWN = 4

# The owner's trial subject from 2026-12-13, as ftp_search's outreach.py `subject_of` and email.md give it.
SUBJECT = "An interactive upgrade of www.{domain}"

# The owner's words, approved 2026-11-19; the redesign's own link added 2026-11-20; the first paragraph reworded and the
# redesign's link put first 2026-11-23; the links moved up under the first paragraph the same day (the hand-sent copy
# puts the report's comparison picture under them); "Ethan Betts. I'm from Perth." added 2026-11-24.
# "The explanation report" and the "What it costs" paragraph after the list, 2026-12-15.
BODY = """Hi {first_name},

My name's Ethan Betts. I'm from Perth. I've rebuilt your website to look, rank and load better. I've hosted it on the links below so you can take a look. There's obviously no obligation but if you like it I'd love to talk to you about it.

See the redesign itself here: {demo}
You can read an explanation of the changes here: {link}

The explanation report goes through every change: what your site does now, what the redesign does instead, and why it matters to your customers or to Google. A few of them:

{listing}

What it costs: this site is $899 (inc. GST) to put live, which includes a round of changes so that it meets your standards and preferences. After that it's $35 a month (inc. GST) for hosting and security updates, with no lock-in contract. Online shops and booking systems are extra and quoted upfront. The site and domain stay in your name.

If you want to go through it first, my number is below. I can explain any part of it. Reply 'no thanks' and I won't email again.

Ethan Betts
Director, freethedesk
0423 853 830
www.freethedesk.com.au
"""


def subject_for(sample: SeoSampleReport) -> str:
    return SUBJECT.format(domain=sample.domain)


def listing(sample: SeoSampleReport) -> str:
    titles = [t.strip() for t in (sample.titles or []) if t and t.strip()][:TITLES_SHOWN]
    return "\n".join(f"{n}. {t}" for n, t in enumerate(titles, 1))


def body_for(sample: SeoSampleReport) -> str:
    # 'there' when no name is known, as the prospect emails greet (owner, 2026-11-19: a name is a bonus).
    return BODY.format(first_name=sample.first_name.strip() or "there", listing=listing(sample), link=sample_link(sample),
                       demo=sample.demo_url)

