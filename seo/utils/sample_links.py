"""A sample's companion report at ``freethedesk.com.au/reports/<business>-<token>``: a preview's or a full build's.

A noindexed, uncached page with the site's footer (``report_page``) and a strip over it whose button opens the
redesign the report describes. Nothing is sent from here, and no ask band follows: the report's own last section is the
next step.
"""

from ..models import SeoSampleReport
from .report_page import report_document


def demo_link(sample: SeoSampleReport, source: str = "") -> str:
    """The redesign's address, with ``?s=<source>`` when the link is placed somewhere its visits should name (the
    counter on the redesign's pages reads it; ``SeoSampleVisitView``)."""
    return f"{sample.demo_url}?s={source}" if source else sample.demo_url


def sample_page_document(sample: SeoSampleReport, document: str) -> str:
    """The report's HTML as the site serves it (``report_document``), its button opening the redesign, with the
    report named as where the visit came from."""
    return report_document(
        sample, document,
        title=f"{sample.business}: website redesign",
        line=f"A concept redesign of {sample.business}'s website: what changed, and why each change matters. "
             "By freethedesk.",
        button=(demo_link(sample, "report"), "Open the redesign"),
    )
