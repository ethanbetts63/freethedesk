from django.db import models

from .gbp_report import SeoGbpReport
from .sample_report import SeoSampleReport


class ReportOpen(models.Model):
    """One open of a report's link, or one step on from it: when, of what (``kind``), where the link came from
    (``source``) and whether it looks like a person or a link preview. The first engagement signal the outreach has
    (owner, 2026-11-04). No address is kept: the user agent alone says whether it was a preview fetch, which is all
    the counts need to tell people from bots, and a random visitor ID tells one browser from another.

    Abstract since the prospect reports' own opens (``SeoProspectOpen``) were retired with them on 2026-12-13 (owner):
    a sample's companion report (``SeoSampleOpen``) and a Google Business Profile audit (``SeoGbpOpen``) each log one
    row each time, by ``report_opens.record_open``, counted only from the email's send on (``report_opens.counted``).
    Each kind of report names its own as ``opens``.
    """

    class Kind(models.TextChoices):
        PAGE = "page", "The page"
        # The PDF behind the page's link, until prospect reports stopped having one (owner, 2026-11-12); kept for
        # the opens recorded before.
        PDF = "pdf", "The PDF"
        # A click from a prospect report on to the SEO page, through ``/reports/<key>/seo``.
        SEO = "seo", "On to the SEO page"
        # A visit to a sample's redesign on the samples site, reported by the counter its pages carry.
        DEMO = "demo", "The redesign"

    opened_at = models.DateTimeField(auto_now_add=True, db_index=True)
    kind = models.CharField(max_length=8, choices=Kind.choices, default=Kind.PAGE)
    # ``?s=`` on the link: email, follow-up, text, dashboard; blank when the link carried none. For a click on to the
    # SEO page, where it was: bar, report or ask. For a visit to a redesign, also ``report``: the report's own button.
    source = models.CharField(max_length=20, blank=True)
    user_agent = models.CharField(max_length=300, blank=True)
    # A crawler, a messaging app's link preview, or no user agent at all.
    likely_bot = models.BooleanField(default=False)
    # The browser's anonymous visitor ID (``report_opens.VISITOR_COOKIE``), so the counts can be of people (owner,
    # 2026-12-16). Null on rows from before it: those count as opens, never as people.
    visitor = models.CharField(max_length=32, null=True, blank=True)

    class Meta:
        abstract = True
        ordering = ["-opened_at"]


class SeoSampleOpen(ReportOpen):
    """An open of a sample's companion report, or a visit to its redesign on the samples site (``kind`` ``demo``)."""

    sample = models.ForeignKey(SeoSampleReport, on_delete=models.CASCADE, related_name="opens")

    def __str__(self) -> str:
        return f"{self.sample.project} {self.kind} {self.opened_at:%Y-%m-%d %H:%M}"


class SeoGbpOpen(ReportOpen):
    """An open of a Google Business Profile audit's link (``kind`` ``page``)."""

    report = models.ForeignKey(SeoGbpReport, on_delete=models.CASCADE, related_name="opens")

    def __str__(self) -> str:
        return f"{self.report.project} {self.kind} {self.opened_at:%Y-%m-%d %H:%M}"
