from rest_framework.response import Response
from rest_framework.views import APIView

from affiliates.utils.permissions import IsInternalApiRequest

from ..models import SeoGbpReport
from ..utils.report_opens import opened_counts
from .samples import ReportSentView, ReportUploadView


class SeoGbpUploadView(ReportUploadView):
    """`POST /api/seo/gbp-reports/` (``project``, ``business``, ``domain``, ``report_html``): a Google Business
    Profile audit's page, from the pipeline's ``publish.py --gbp``, and its link (``/gbp-report/<business>-<token>``),
    as a sample's companion report is uploaded (``ReportUploadView``; owner, 2026-12-18)."""

    model = SeoGbpReport

    def details(self, report, data) -> None:
        """The page's kind, from the uploaded file's name: ``setup.html`` is a set-up report, anything else an
        audit."""
        name = data["report_html"].name.rsplit("/", 1)[-1].lower()
        report.kind = SeoGbpReport.Kind.SETUP if name == "setup.html" else SeoGbpReport.Kind.AUDIT


class SeoGbpSentView(ReportSentView):
    """`POST /api/seo/gbp-reports/sent/` (``project``, ``sent_at``): the owner sent an audit's link by hand, from
    ``outreach.py sent --gbp``; its opens count from then (``ReportSentView``)."""

    model = SeoGbpReport


class SeoGbpStatusView(APIView):
    """`GET /api/seo/gbp-reports/status/`: every audit's opens since its link was sent, by people only, as a sample's
    report's are counted (``opened_counts``), for the sample outbox (``outreach.py sync``)."""

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]

    def get(self, request):
        rows = SeoGbpReport.objects.annotate(**opened_counts()).order_by("created_at")
        return Response({"gbp_reports": [
            {"project": row.project, "domain": row.domain, "sent_at": row.sent_at, "opens": row.open_count,
             "last_opened_at": row.last_opened_at, "people": row.report_people, "opens_no_id": row.opens_no_id}
            for row in rows
        ]})
