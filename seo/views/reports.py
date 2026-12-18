from django.http import Http404, HttpResponse, HttpResponseRedirect
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from ..models import ReportOpen, SeoGbpReport, SeoSampleReport
from ..utils.gbp_links import gbp_page_document
from ..utils.report_opens import record_open
from ..utils.report_page import page_headers, report_key, report_link, token_of
from ..utils.sample_links import sample_page_document


class SeoReportPageView(APIView):
    """`GET /api/seo/r/<key>/`, served at ``/reports/<business>-<token>`` by the site: a sample's companion report as
    a page, for the link. Every report the site serves there is one (``SeoSampleReport``): a plugin preview's and a
    full build's alike, uploaded through ``POST /api/seo/samples/``.

    No sign-in: the token is the key, and the page is noindexed, linked from nowhere, and never cached between. A link
    with the token under another name is sent on to the named address. Each open is logged against the report with
    where the link came from (``?s=``) and the browser's visitor ID, which the page sets on a first open. The prospect
    reports that shared the address were retired on 2026-12-13 (owner): their links now 404.

    A Google Business Profile audit is served the same way at its own address (``SeoGbpReportPageView``).
    """

    throttle_scope = "report"
    authentication_classes = []
    permission_classes = [AllowAny]
    #: The kind of report served, and how its page is made from its file.
    model = SeoSampleReport
    document = staticmethod(sample_page_document)

    def get(self, request, key):
        report = self.model.objects.filter(link_token=token_of(key)).first()
        if report is None or not report.report_html:
            raise Http404
        if key != report_key(report):
            return page_headers(HttpResponseRedirect(report_link(report)))
        with report.report_html.open("rb") as handle:
            document = handle.read().decode("utf-8")
        response = page_headers(
            HttpResponse(self.document(report, document), content_type="text/html; charset=utf-8")
        )
        record_open(report, request, response, ReportOpen.Kind.PAGE)
        return response


class SeoGbpReportPageView(SeoReportPageView):
    """`GET /api/seo/g/<key>/`, served at ``/gbp-report/<business>-<token>`` by the site: a Google Business Profile
    audit (``SeoGbpReport``) as a page, for the link, exactly as a sample's companion report is served (owner,
    2026-12-18). Uploaded through ``POST /api/seo/gbp-reports/``."""

    model = SeoGbpReport
    document = staticmethod(gbp_page_document)
