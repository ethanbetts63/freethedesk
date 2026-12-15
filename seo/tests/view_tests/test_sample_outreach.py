"""The sample email: held by the pipeline and answered as it would go; the server sends nothing, the owner sends it by
hand (the server's approve, hourly send and follow-up were retired on 2026-12-13)."""

import hashlib

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.urls import reverse
from freetheplatform.messaging import Message, suppress

from seo.models import SeoSampleReport
from seo.utils.sample_links import sample_link
from seo.utils.sample_sending import body_for, subject_for

pytestmark = pytest.mark.django_db

HTML = b"<!doctype html>\n<html lang=\"en\">\n<head>\n<title>Companion</title>\n</head>\n<body><p>What changed.</p></body>\n</html>\n"
SHA = hashlib.sha256(HTML).hexdigest()
TITLES = [
    "A clean header and one look, not graffiti over photos",
    "Call or book from the first screen on a phone",
    "Your number and Book a Consultation on every page",
    "A home page that says what you do and where",
    "A fifth the email leaves out",
]


def publish(api_client, key, html=HTML, project="embycabinets", **fields):
    data = {
        "project": project, "business": "Emby Cabinets", "domain": "embycabinets.com",
        "demo_url": "https://samples.freethedesk.com.au/emby-cabinets/",
        "report_html": SimpleUploadedFile("companion.html", html, content_type="text/html"), **fields,
    }
    return api_client.post(reverse("seo-sample-upload"), data, format="multipart", HTTP_X_INTERNAL_API_KEY=key)


def hold(api_client, key, project="embycabinets", **fields):
    data = {"project": project, "email": "Embycabinets@gmail.com", "first_name": "Scott", "contact_name": "Scott",
            "phone": "0458 427 495", "domain": "www.embycabinets.com", "titles": TITLES[:4], **fields}
    return api_client.post(reverse("seo-sample-hold"), data, format="json", HTTP_X_INTERNAL_API_KEY=key)


@pytest.fixture
def held(api_client, internal_key):
    publish(api_client, internal_key)
    assert hold(api_client, internal_key).status_code == 201
    return SeoSampleReport.objects.get()


def test_the_email_is_the_owners_words_with_four_titles_and_the_link(held):
    assert subject_for(held) == "An interactive upgrade of www.embycabinets.com"
    assert body_for(held) == f"""Hi Scott,

My name's Ethan Betts. I'm from Perth. I've rebuilt your website to look, rank and load better. I've hosted it on the links below so you can take a look. There's obviously no obligation but if you like it I'd love to talk to you about it.

See the redesign itself here: https://samples.freethedesk.com.au/emby-cabinets/
You can read an explanation of the changes here: {sample_link(held)}

The explanation report goes through every change: what your site does now, what the redesign does instead, and why it matters to your customers or to Google. A few of them:

1. A clean header and one look, not graffiti over photos
2. Call or book from the first screen on a phone
3. Your number and Book a Consultation on every page
4. A home page that says what you do and where

What it costs: this site is $899 (inc. GST) to put live, which includes a round of changes so that it meets your standards and preferences. After that it's $35 a month (inc. GST) for hosting and security updates, with no lock-in contract. Online shops and booking systems are extra and quoted upfront. The site and domain stay in your name.

If you want to go through it first, my number is below. I can explain any part of it. Reply 'no thanks' and I won't email again.

Ethan Betts
Director, freethedesk
0423 853 830
www.freethedesk.com.au
"""


def test_hold_needs_the_secret_and_a_published_sample(api_client, internal_key):
    assert hold(api_client, "wrong").status_code in (401, 403)
    assert hold(api_client, internal_key).status_code == 404


def test_hold_refuses_fewer_than_four_titles(api_client, internal_key):
    publish(api_client, internal_key)
    assert hold(api_client, internal_key, titles=TITLES[:3]).status_code == 400
    assert SeoSampleReport.objects.get().held_at is None


def test_a_sample_with_no_name_is_held_and_greets_there(api_client, internal_key):
    from seo.utils.sample_sending import body_for

    publish(api_client, internal_key)
    assert hold(api_client, internal_key, first_name="", contact_name="").status_code in (200, 201)
    sample = SeoSampleReport.objects.get()
    assert sample.held_at is not None
    assert body_for(sample).startswith("Hi there,\n\n")


def test_a_hold_answers_the_email_and_sends_nothing(api_client, internal_key, outbox):
    publish(api_client, internal_key)
    answer = hold(api_client, internal_key)
    assert answer.status_code == 201 and answer.json()["outcome"] == "held"
    sample = SeoSampleReport.objects.get()
    assert answer.json()["subject"] == subject_for(sample)
    assert answer.json()["body"] == body_for(sample)
    assert answer.json()["page_sha256"] == SHA
    assert outbox == []
    assert not Message.objects.exists()


def test_the_server_no_longer_approves_or_follows_up(api_client, internal_key, held):
    for path in ("/api/seo/samples/approve/", "/api/seo/samples/follow-up/"):
        response = api_client.post(path, {"project": "embycabinets", "page_sha256": SHA}, format="json",
                                   HTTP_X_INTERNAL_API_KEY=internal_key)
        assert response.status_code == 404
    held.refresh_from_db()
    assert held.approved_at is None and held.sent_at is None


def test_a_changed_page_takes_an_old_approval_back_and_the_same_page_does_not(api_client, internal_key, held):
    # Rows approved before the server's sending was retired still carry the word; a changed page clears it.
    SeoSampleReport.objects.filter(pk=held.pk).update(approved_at=held.held_at)
    assert publish(api_client, internal_key).json()["held_again"] is False
    held.refresh_from_db()
    assert held.approved_at is not None

    assert publish(api_client, internal_key, html=HTML.replace(b"What", b"How")).json()["held_again"] is True
    held.refresh_from_db()
    assert held.approved_at is None


def test_a_sample_already_sent_is_not_held_again(api_client, internal_key, held):
    SeoSampleReport.objects.filter(pk=held.pk).update(sent_at=held.held_at)
    assert hold(api_client, internal_key).json()["outcome"] == "already_sent"


def test_one_email_per_business(api_client, internal_key, held):
    publish(api_client, internal_key, project="other")
    assert hold(api_client, internal_key, project="other").json()["field"] == "email"
    assert hold(api_client, internal_key, project="other", email="b@other.com.au").json()["field"] == "domain"

    # An address a retired prospect report email, or the note after its call, went to: the message log says so.
    for n, message_type in enumerate(("seo_prospect.6", "seo_followup")):
        address = f"owner{n}@prospect.com.au"
        Message.objects.create(to=address, channel="email", message_type=message_type, subject="A list of fixes")
        refused = hold(api_client, internal_key, project="other", email=address.upper(), domain="x.com.au")
        assert refused.status_code == 409 and refused.json()["field"] == "email"

    # Any other message to an address is no bar.
    Message.objects.create(to="free@other.com.au", channel="email", message_type="enquiry.admin_new")
    assert hold(api_client, internal_key, project="other", email="free@other.com.au",
                domain="other.com.au").status_code == 201


def test_a_suppressed_address_is_refused_at_hold(api_client, internal_key, held):
    publish(api_client, internal_key, project="other")
    suppress("x@other.com.au")
    refused = hold(api_client, internal_key, project="other", email="x@other.com.au", domain="other.com.au")
    assert refused.status_code == 409 and refused.json()["outcome"] == "suppressed"
