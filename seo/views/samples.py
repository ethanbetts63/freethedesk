import hashlib
import json
import re

from django.db import IntegrityError
from django.db.models import Count, Max, Q
from django.utils import timezone
from freetheplatform.messaging import Message, is_suppressed
from rest_framework import serializers, status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from affiliates.utils.permissions import IsInternalApiRequest

from ..models import SeoSampleOpen, SeoSampleReport
from ..utils.report_opens import SOURCES, counted, record_open
from ..utils.sample_links import sample_link
from ..utils.sample_sending import TITLES_SHOWN, body_for, subject_for

#: A report page is one self-contained HTML file, its screenshots inline; a few MB each.
MAX_REPORT_BYTES = 25 * 1024 * 1024


def _sha256(field) -> str:
    """A stored page's hash, read in chunks."""
    digest = hashlib.sha256()
    field.open("rb")
    try:
        for chunk in field.chunks():
            digest.update(chunk)
    finally:
        field.close()
    return digest.hexdigest()


def _upload_sha256(upload) -> str:
    """An uploaded page's hash, left ready to be saved."""
    digest = hashlib.sha256()
    for chunk in upload.chunks():
        digest.update(chunk)
    upload.seek(0)
    return digest.hexdigest()


def stored_sha256(sample: SeoSampleReport) -> str:
    """The page as stored: the row's record of it, or read from the file for a row uploaded before it was kept."""
    if not sample.page_sha256 and sample.report_html:
        sample.page_sha256 = _sha256(sample.report_html)
        SeoSampleReport.objects.filter(pk=sample.pk).update(page_sha256=sample.page_sha256)
    return sample.page_sha256


def _outreach(sample: SeoSampleReport) -> dict:
    """What the outbox shows of a row's email."""
    return {
        "project": sample.project, "link": sample_link(sample), "email": sample.email,
        "held_at": sample.held_at, "approved_at": sample.approved_at, "sent_at": sample.sent_at,
        "follow_up_queued_at": sample.follow_up_queued_at, "followed_up_at": sample.followed_up_at,
        "page_sha256": stored_sha256(sample),
        **({"subject": subject_for(sample), "body": body_for(sample)} if sample.held_at else {}),
    }


class SampleUploadSerializer(serializers.Serializer):
    project = serializers.RegexField(r"^[a-z0-9][a-z0-9-]{0,63}$")
    business = serializers.CharField(max_length=255)
    domain = serializers.CharField(max_length=255, required=False, allow_blank=True)
    demo_url = serializers.URLField(max_length=500)
    report_html = serializers.FileField()

    def validate_report_html(self, value):
        if value.size > MAX_REPORT_BYTES:
            raise serializers.ValidationError("The report page is too large.")
        if not value.name.lower().endswith(".html"):
            raise serializers.ValidationError("The report must be an .html page.")
        return value


class SeoSampleUploadView(APIView):
    """`POST /api/seo/samples/`: a sample's companion report, from ``publish.py`` each time the demos go up.

    A new project gets a row and a link (``/reports/<business>-<token>``); a project already here has its page and
    details replaced and keeps its link, so a link already sent stays good. Nothing is emailed from here. A row
    approved before the server's sample sending was retired (2026-12-13) whose page, business or domain changes loses
    the approval (``held_again``). Answers the link.
    """

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        upload = SampleUploadSerializer(data=request.data)
        upload.is_valid(raise_exception=True)
        data = upload.validated_data
        sample = SeoSampleReport.objects.filter(project=data["project"]).first()
        created = sample is None
        if created:
            sample = SeoSampleReport(project=data["project"])
        before = (stored_sha256(sample), sample.business, sample.domain) if not created else None
        sample.business = data["business"]
        sample.domain = data.get("domain", "")
        sample.demo_url = data["demo_url"]
        sample.page_sha256 = _upload_sha256(data["report_html"])
        old = sample.report_html.name if sample.report_html else ""
        sample.report_html.save(f"sample_{data['project']}.html", data["report_html"], save=False)
        held_again = bool(before and sample.approved_at and not sample.sent_at
                          and before != (sample.page_sha256, sample.business, sample.domain))
        if held_again:
            sample.approved_at = None
        sample.save()
        if old and old != sample.report_html.name:
            sample.report_html.storage.delete(old)
        return Response(
            {"outcome": "created" if created else "replaced", "link": sample_link(sample), "held_again": held_again},
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class SampleHoldSerializer(serializers.Serializer):
    project = serializers.RegexField(r"^[a-z0-9][a-z0-9-]{0,63}$")
    email = serializers.EmailField()
    first_name = serializers.CharField(max_length=60, required=False, allow_blank=True)
    contact_name = serializers.CharField(max_length=255, required=False, allow_blank=True)
    email_source = serializers.CharField(max_length=500, required=False, allow_blank=True)
    phone = serializers.CharField(max_length=40, required=False, allow_blank=True)
    domain = serializers.CharField(max_length=255)
    # The report's first four change titles, in its order: a JSON list, or the field repeated.
    titles = serializers.ListField(child=serializers.CharField(max_length=300), min_length=TITLES_SHOWN)

    def to_internal_value(self, data):
        if hasattr(data, "getlist"):
            raw = data.getlist("titles")
            data = {key: data.get(key) for key in data}
            data["titles"] = json.loads(raw[0]) if len(raw) == 1 and raw[0].startswith("[") else raw
        return super().to_internal_value(data)

    def validate_email(self, value):
        return value.strip().lower()

    def validate_domain(self, value):
        value = value.strip().lower().removeprefix("https://").removeprefix("http://").split("/")[0]
        return value.removeprefix("www.")


class SeoSampleHoldView(APIView):
    """`POST /api/seo/samples/hold/`: a published sample put in the outbox, held for the owner's word.

    Sets the contact and the four titles on the project's row and answers the subject and body as they would go.
    Nothing is emailed from the server: the owner sends the email by hand (the server's approve and follow-up were
    retired on 2026-12-13). One email per business: an address or domain another sample holds, or an address the
    retired prospect report emails went to (the message log), is refused with 409, as is a suppressed address and a
    sample already sent. A held row may be held again with new details.
    """

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        hold = SampleHoldSerializer(data=request.data)
        hold.is_valid(raise_exception=True)
        data = hold.validated_data
        sample = SeoSampleReport.objects.filter(project=data["project"]).first()
        if sample is None:
            return Response({"outcome": "unknown", "detail": "No sample has this project: publish it first."},
                            status=status.HTTP_404_NOT_FOUND)
        if sample.sent_at:
            return Response({"outcome": "already_sent", "sent_at": sample.sent_at}, status=status.HTTP_409_CONFLICT)
        email, domain = data["email"], data["domain"]
        others = SeoSampleReport.objects.exclude(pk=sample.pk).filter(held_at__isnull=False)
        for field, value in (("email", email), ("domain", domain)):
            if others.filter(**{field: value}).exists():
                return Response({"outcome": "already_known", "field": field,
                                 "detail": f"Another sample holds this {field}."}, status=status.HTTP_409_CONFLICT)
        # The prospect report rows went with their emails (2026-12-13); the log keeps whom those emails went to.
        prospect_mail = Q(message_type__startswith="seo_prospect") | Q(message_type="seo_followup")
        if Message.objects.filter(prospect_mail, to__iexact=email).exists():
            return Response({"outcome": "already_known", "field": "email",
                             "detail": "A prospect report email went to this address."},
                            status=status.HTTP_409_CONFLICT)
        if is_suppressed(email):
            return Response({"outcome": "suppressed", "detail": "The address is on the suppression list."},
                            status=status.HTTP_409_CONFLICT)
        sample.email = email
        sample.domain = domain
        sample.first_name = data["first_name"].strip()
        sample.contact_name = data.get("contact_name", "").strip()
        sample.email_source = data.get("email_source", "")
        sample.phone = data.get("phone", "")
        sample.titles = [t.strip() for t in data["titles"]][:TITLES_SHOWN]
        sample.held_at = sample.held_at or timezone.now()
        sample.approved_at = None
        try:
            sample.save()
        except IntegrityError:
            return Response({"outcome": "already_known", "field": "email",
                             "detail": "Another sample holds this email."}, status=status.HTTP_409_CONFLICT)
        return Response({"outcome": "held", **_outreach(sample)}, status=status.HTTP_201_CREATED)


#: A redesign's folder on the samples site, as the counter reports it: the first part of the page's path.
DEMO = re.compile(r"[a-z0-9][a-z0-9-]{0,79}")

#: Where a visit to a redesign came from: a link's own ``?s=``, or the companion report's "Open the redesign".
VISIT_SOURCES = (*SOURCES, "report")


class SeoSampleVisitView(APIView):
    """`POST /api/seo/samples/visit/` (form fields ``demo``, ``s``): a visit to a sample's redesign, from the counter
    every page on the samples site carries (``../ftp_search``, ``publish.py``'s ``visit.js``), once per browser tab.

    Logged as a companion report's open is, beside it (``kind`` ``demo``): not the owner signed in, previews and
    crawlers marked, counted only from the email's send on. Public, since anyone the link reaches may open the
    redesign; all it can write is one bounded row against a redesign that exists. The counter posts to the site's
    own address, so the request carries the site's cookies and no CORS is opened.
    """

    throttle_scope = "sample-visit"
    authentication_classes = []
    permission_classes = [AllowAny]
    parser_classes = [FormParser]

    def post(self, request):
        demo = str(request.data.get("demo", ""))
        if not DEMO.fullmatch(demo):
            return Response(status=status.HTTP_400_BAD_REQUEST)
        sample = SeoSampleReport.objects.filter(demo_url__endswith=f"/{demo}/").first()
        if sample is None:
            return Response(status=status.HTTP_404_NOT_FOUND)
        source = str(request.data.get("s", ""))
        record_open(sample, request, SeoSampleOpen.Kind.DEMO, source=source if source in VISIT_SOURCES else "")
        return Response(status=status.HTTP_204_NO_CONTENT)


class SeoSampleStatusView(APIView):
    """`GET /api/seo/samples/status/`: every sample with what became of its email, for the sample outbox
    (``outreach.py sync``): how many people opened the report and how many visited the redesign since it was sent,
    and when last."""

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]

    def get(self, request):
        opened, visited = counted(SeoSampleOpen.Kind.PAGE), counted(SeoSampleOpen.Kind.DEMO)
        rows = SeoSampleReport.objects.annotate(
            open_count=Count("opens", filter=opened, distinct=True),
            last_opened_at=Max("opens__opened_at", filter=opened),
            visit_count=Count("opens", filter=visited, distinct=True),
            last_visited_at=Max("opens__opened_at", filter=visited),
        ).order_by("created_at")
        return Response({"samples": [
            {"project": row.project, "sent_at": row.sent_at, "opens": row.open_count,
             "last_opened_at": row.last_opened_at, "demo_visits": row.visit_count,
             "last_visited_at": row.last_visited_at}
            for row in rows
        ]})

