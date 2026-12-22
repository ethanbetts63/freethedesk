"""A Google Business Profile audit: uploaded by the pipeline's publish, served at /gbp-report/<business>-<token>,
as a sample's companion report is at /reports/ (owner, 2026-12-18)."""

from datetime import timedelta

import pytest
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client
from django.urls import reverse
from django.utils import timezone
from freetheplatform.auth.conf import cookie_names
from rest_framework_simplejwt.tokens import AccessToken

from core.utils.urls import site_url
from seo.models import SeoGbpOpen, SeoGbpReport, SeoSampleReport
from seo.utils.report_opens import VISITOR_COOKIE
from seo.utils.report_page import report_key

pytestmark = pytest.mark.django_db

HTML = (b"<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Audit</title>\n</head>\n"
        b"<body>\n<main><p>Reply to your 2 unanswered complaints.</p></main>\n</body>\n</html>\n")
PHONE_UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) "
            "Version/17.0 Mobile/15E148 Safari/604.1")
PREVIEW_UA = "facebookexternalhit/1.1"


def upload(api_client, key, html=HTML, name="report.html", **fields):
    data = {
        "project": "verlek-com-au",
        "business": "Verlek Electrical Solutions",
        "domain": "verlek.com.au",
        "report_html": SimpleUploadedFile(name, html, content_type="text/html"),
        **fields,
    }
    return api_client.post(reverse("seo-gbp-upload"), data, format="multipart", HTTP_X_INTERNAL_API_KEY=key)


def page(client, report, agent=PHONE_UA, query=""):
    return client.get(reverse("seo-gbp-report-page", args=[report_key(report)]) + query, HTTP_USER_AGENT=agent)


def status(api_client, key):
    answer = api_client.get(reverse("seo-gbp-status"), HTTP_X_INTERNAL_API_KEY=key)
    assert answer.status_code == 200
    (row,) = answer.json()["gbp_reports"]
    return row


def sent(api_client, key, at, project="verlek-com-au"):
    return api_client.post(reverse("seo-gbp-sent"), {"project": project, "sent_at": at.isoformat()},
                           format="json", HTTP_X_INTERNAL_API_KEY=key)


def test_an_upload_needs_the_shared_secret(api_client, internal_key):
    assert upload(api_client, "wrong").status_code in (401, 403)
    assert api_client.get(reverse("seo-gbp-status"), HTTP_X_INTERNAL_API_KEY="wrong").status_code in (401, 403)
    assert sent(api_client, "wrong", timezone.now()).status_code in (401, 403)
    assert not SeoGbpReport.objects.exists()


def test_an_upload_gives_the_audit_its_own_link_and_a_second_keeps_it(api_client, internal_key):
    first = upload(api_client, internal_key)
    assert first.status_code == 201
    report = SeoGbpReport.objects.get()
    assert first.json()["link"] == f"{site_url()}/gbp-report/verlek-electrical-solutions-{report.link_token}"
    assert report.domain == "verlek.com.au"

    second = upload(api_client, internal_key, html=HTML.replace(b"complaints", b"reviews"))
    assert second.status_code == 200
    assert second.json()["link"] == first.json()["link"]
    report.refresh_from_db()
    with report.report_html.open("rb") as handle:
        assert b"unanswered reviews" in handle.read()
    # A sample's report is another row: the same project name in both is no clash.
    assert not SeoSampleReport.objects.exists()


def test_the_same_project_as_a_sample_keeps_its_own_page(api_client, internal_key):
    api_client.post(reverse("seo-sample-upload"), {
        "project": "verlek-com-au", "business": "Verlek Electrical Solutions", "domain": "verlek.com.au",
        "demo_url": "https://previews.freethedesk.com.au/verlek/",
        "report_html": SimpleUploadedFile("companion.html", b"<html><head></head><body>Sample</body></html>"),
    }, format="multipart", HTTP_X_INTERNAL_API_KEY=internal_key)
    upload(api_client, internal_key)

    sample, audit = SeoSampleReport.objects.get(), SeoGbpReport.objects.get()
    assert sample.report_html.name != audit.report_html.name
    with sample.report_html.open("rb") as handle:
        assert handle.read() == b"<html><head></head><body>Sample</body></html>"


def test_the_page_serves_the_audit_noindexed_without_a_redesign_button(api_client, internal_key, client):
    upload(api_client, internal_key)
    report = SeoGbpReport.objects.get()

    answer = page(client, report)
    document = answer.content.decode()

    assert answer.status_code == 200
    assert answer["X-Robots-Tag"] == "noindex, nofollow, noarchive"
    assert "no-store" in answer["Cache-Control"]
    assert '<meta name="robots" content="noindex, nofollow, noarchive">' in document
    assert "Reply to your 2 unanswered complaints." in document
    assert ('<meta property="og:title" content="Verlek Electrical Solutions: Google Business Profile audit">'
            in document)
    assert 'class="ftd-bar"' in document and 'class="ftd-bar__cta"' not in document
    assert 'class="ftd-foot"' in document
    # Logged against the audit: one row a look, by a person, with where the link came from.
    page(client, report, query="?s=text")
    assert [(o.kind, o.source, o.likely_bot) for o in report.opens.order_by("id")] == [
        ("page", "", False), ("page", "text", False)]


def test_a_set_up_report_has_its_own_preview_text_and_keeps_its_link(api_client, internal_key, client):
    first = upload(api_client, internal_key)
    report = SeoGbpReport.objects.get()
    assert report.kind == SeoGbpReport.Kind.AUDIT

    # The same project uploaded again as setup.html: a set-up report, at the same link.
    second = upload(api_client, internal_key, name="setup.html")
    assert second.status_code == 200 and second.json()["link"] == first.json()["link"]
    report.refresh_from_db()
    assert report.kind == SeoGbpReport.Kind.SETUP
    document = page(client, report).content.decode()
    assert ('<meta property="og:title" content="Verlek Electrical Solutions: Google Business Profile set-up">'
            in document)
    assert ('<meta name="twitter:description" content="The Google Business Profile to create for Verlek Electrical '
            'Solutions, field by field, ready to copy. By freethedesk.">' in document)
    assert "audit" not in document.split("<title>")[0]

    # Back to report.html: an audit again.
    upload(api_client, internal_key)
    report.refresh_from_db()
    assert report.kind == SeoGbpReport.Kind.AUDIT
    assert "Google Business Profile audit" in page(client, report).content.decode()


def test_the_token_alone_is_sent_on_and_a_sample_token_is_not_an_audit(api_client, internal_key, client):
    upload(api_client, internal_key)
    report = SeoGbpReport.objects.get()

    bare = client.get(reverse("seo-gbp-report-page", args=[report.link_token]))
    assert bare.status_code == 302
    assert bare["Location"].endswith(f"/gbp-report/{report_key(report)}")
    # The audit's token under the samples' address is nobody's.
    assert client.get(reverse("seo-report-page", args=[report_key(report)])).status_code == 404
    assert client.get(reverse("seo-gbp-report-page", args=["nobody-abcdefghjk"])).status_code == 404


def test_the_owner_is_not_logged(api_client, internal_key, client, staff_user):
    upload(api_client, internal_key)
    report = SeoGbpReport.objects.get()
    client.cookies[cookie_names()[0]] = str(AccessToken.for_user(staff_user))

    assert page(client, report).status_code == 200
    assert not SeoGbpOpen.objects.exists()


def test_the_status_counts_people_from_the_hand_send(api_client, internal_key, client):
    upload(api_client, internal_key)
    report = SeoGbpReport.objects.get()

    # Not sent: a look is the owner checking the page, and counts for nothing.
    page(client, report)
    SeoGbpOpen.objects.update(opened_at=timezone.now() - timedelta(hours=3))
    row = status(api_client, internal_key)
    assert (row["project"], row["domain"], row["sent_at"], row["opens"], row["people"]) == (
        "verlek-com-au", "verlek.com.au", None, 0, 0)

    at = timezone.now() - timedelta(hours=2)
    assert sent(api_client, internal_key, at, project="nobody").status_code == 404
    assert sent(api_client, internal_key, timezone.now() + timedelta(days=1)).status_code == 400
    first = sent(api_client, internal_key, at)
    assert first.status_code == 200 and first.json()["outcome"] == "set"
    assert sent(api_client, internal_key, at).json()["outcome"] == "unchanged"
    assert sent(api_client, internal_key, at - timedelta(days=1)).status_code == 409

    # One person twice, another once, a link preview never; the look before the send stays out.
    page(client, report)
    page(client, report)
    page(Client(), report)
    page(Client(), report, agent=PREVIEW_UA)
    report.opens.create(kind=SeoGbpOpen.Kind.PAGE)  # a row with no visitor ID: an open, never a person
    row = status(api_client, internal_key)
    assert (row["opens"], row["people"], row["opens_no_id"]) == (4, 2, 1)
    assert row["last_opened_at"] is not None
    assert VISITOR_COOKIE in client.cookies
