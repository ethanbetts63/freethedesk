from django.http import Http404, HttpResponse, HttpResponseRedirect
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from ..models import SeoSampleOpen, SeoSampleReport
from ..utils.report_opens import record_open
from ..utils.report_page import page_headers, token_of
from ..utils.sample_links import sample_key, sample_link, sample_page_document


class SeoReportPageView(APIView):
    """`GET /api/seo/r/<key>/`, served at ``/reports/<business>-<token>`` by the site: a sample's companion report as
    a page, for the link. Every report the site serves is one (``SeoSampleReport``): a plugin preview's and a full
    build's alike, uploaded through ``POST /api/seo/samples/``.

    No sign-in: the token is the key, and the page is noindexed, linked from nowhere, and never cached between. A link
    with the token under another name is sent on to the named address. Each open is logged against the sample with
    where the link came from (``?s=``) and the browser's visitor ID, which the page sets on a first open. The prospect reports that shared the address were retired on 2026-12-13
    (owner): their links now 404.
    """

    throttle_scope = "report"
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request, key):
        sample = SeoSampleReport.objects.filter(link_token=token_of(key)).first()
        if sample is None or not sample.report_html:
            raise Http404
        if key != sample_key(sample):
            return page_headers(HttpResponseRedirect(sample_link(sample)))
        with sample.report_html.open("rb") as handle:
            document = handle.read().decode("utf-8")
        response = page_headers(
            HttpResponse(sample_page_document(sample, document), content_type="text/html; charset=utf-8")
        )
        record_open(sample, request, response, SeoSampleOpen.Kind.PAGE)
        return response
