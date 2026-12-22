from django.db import models

from .hosted_report import HostedReport


class SeoGbpReport(HostedReport):
    """A Google Business Profile audit of a business, as the plugin's audit-gbp command writes it
    (``../redesigns/gbp-audit/<project>/report.html``, one self-contained page, its pictures inline).

    Hosted as a sample's companion report is (owner, 2026-12-18: "copy exactly what the website reports have done"):
    uploaded by the pipeline's publish (``../ftp_search/_samples/tools/publish/publish.py --gbp``) through
    ``POST /api/seo/gbp-reports/``, served at ``/gbp-report/<business>-<token>``, noindexed and linked from nowhere,
    and each open logged (``SeoGbpOpen``, ``opens``) and counted from ``sent_at`` on, which ``outreach.py sent --gbp``
    posts when the owner sends the link by hand. A project already here has its page replaced and keeps its link.
    ``project`` is the audit's folder: the domain with dots as hyphens (``verlek-com-au``). See
    ``_docs/sample-outreach.md``.
    """

    LINK_PATH = "gbp-report"
    FILE_PREFIX = "gbp"

    class Kind(models.TextChoices):
        AUDIT = "audit", "An audit of a profile (report.html)"
        SETUP = "setup", "A profile to create, for a business with none (setup.html)"

    # Which page it is, from the uploaded file's name (the stored file is renamed), for its link-preview text
    # (``gbp_links``). Rows from before it was kept are audits.
    kind = models.CharField(max_length=8, choices=Kind.choices, default=Kind.AUDIT)

    def __str__(self) -> str:
        what = "set-up" if self.kind == self.Kind.SETUP else "audit"
        return f"{self.business} (Google Business Profile {what})"
