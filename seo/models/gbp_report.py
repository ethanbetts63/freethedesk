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

    def __str__(self) -> str:
        return f"{self.business} (Google Business Profile audit)"
