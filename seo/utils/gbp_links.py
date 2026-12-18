"""A Google Business Profile audit at ``freethedesk.com.au/gbp-report/<business>-<token>`` (``SeoGbpReport``; owner,
2026-12-18).

Served as a sample's companion report is (``report_page``): noindexed, uncached, the site's strip over it and its
footer under it. The strip has no button: the report has no redesign to open, and its own last section is the next
step.
"""

from ..models import SeoGbpReport
from .report_page import report_document


def gbp_page_document(report: SeoGbpReport, document: str) -> str:
    """The audit's HTML as the site serves it (``report_document``)."""
    return report_document(
        report, document,
        title=f"{report.business}: Google Business Profile audit",
        line=f"An audit of {report.business}'s Google Business Profile as customers see it: what to fix, and why. "
             "By freethedesk.",
    )
