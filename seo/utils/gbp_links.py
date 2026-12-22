"""A Google Business Profile audit at ``freethedesk.com.au/gbp-report/<business>-<token>`` (``SeoGbpReport``; owner,
2026-12-18).

Served as a sample's companion report is (``report_page``): noindexed, uncached, the site's strip over it and its
footer under it. The strip has no button: the report has no redesign to open, and its own last section is the next
step.

A set-up report (``setup.html``, for a business with no profile; ``SeoGbpReport.kind``) is served the same way with
its own link-preview text.
"""

from ..models import SeoGbpReport
from .report_page import report_document


def _preview_text(report: SeoGbpReport) -> tuple[str, str]:
    """The link preview's title and line: an audit's, or a set-up report's (a business with no profile; ``kind``)."""
    if report.kind == SeoGbpReport.Kind.SETUP:
        return (f"{report.business}: Google Business Profile set-up",
                f"The Google Business Profile to create for {report.business}, field by field, ready to copy. "
                "By freethedesk.")
    return (f"{report.business}: Google Business Profile audit",
            f"An audit of {report.business}'s Google Business Profile as customers see it: what to fix, and why. "
            "By freethedesk.")


def gbp_page_document(report: SeoGbpReport, document: str) -> str:
    """The audit's or set-up report's HTML as the site serves it (``report_document``)."""
    title, line = _preview_text(report)
    return report_document(report, document, title=title, line=line)
