from django.db import models

from .prospect import new_link_token
from .storage import private_prospect_report_storage


class HostedReport(models.Model):
    """A report page the site serves for the pipeline in ``../ftp_search``: one self-contained HTML file, uploaded by
    shared secret, served at ``/<LINK_PATH>/<business>-<token>``, noindexed, linked from nowhere, and its opens logged
    (``report_opens``), counted from ``sent_at`` on.

    Two kinds: a sample's companion report (``SeoSampleReport``, ``/reports/``) and a Google Business Profile audit
    (``SeoGbpReport``, ``/gbp-report/``; owner, 2026-12-18: "copy exactly what the website reports have done").
    """

    #: The first part of the report's address on the site: ``/<LINK_PATH>/<business>-<token>``.
    LINK_PATH = ""
    #: The stored page's name: ``<FILE_PREFIX>_<project>.html``, so two kinds of report for one project never collide.
    FILE_PREFIX = ""

    # The report's project in ../ftp_search (or ../redesigns), the row's key.
    project = models.CharField(max_length=64, unique=True)
    business = models.CharField(max_length=255)
    # The business's own domain, no scheme or www.
    domain = models.CharField(max_length=255, blank=True)
    report_html = models.FileField(storage=private_prospect_report_storage, upload_to="", max_length=255)
    # The page's SHA-256 as last uploaded.
    page_sha256 = models.CharField(max_length=64, blank=True)
    # The unguessable tail of the link, set once and kept when the page is replaced.
    link_token = models.CharField(max_length=16, unique=True, default=new_link_token)
    # When the email that carries the link went, posted by the pipeline when the owner sends it by hand.
    # ``report_opens.counted`` counts from it.
    sent_at = models.DateTimeField(null=True, blank=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        ordering = ["created_at"]
