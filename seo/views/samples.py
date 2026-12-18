import hashlib
import json
import re
from datetime import timedelta

from django.db import IntegrityError
from django.db.models import Count, Max, Q
from django.http import HttpResponse
from django.utils import timezone
from freetheplatform.messaging import Message, is_suppressed
from rest_framework import serializers, status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from affiliates.utils.permissions import IsInternalApiRequest

from ..models import SeoSampleOpen, SeoSampleReport
from ..utils.report_opens import SOURCES, counted, mark_owner, opened_counts, owners_browser, record_open, signed_in_staff
from ..utils.report_page import page_headers, report_link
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


def stored_sha256(report) -> str:
    """The page as stored: the row's record of it, or read from the file for a row uploaded before it was kept."""
    if not report.page_sha256 and report.report_html:
        report.page_sha256 = _sha256(report.report_html)
        type(report).objects.filter(pk=report.pk).update(page_sha256=report.page_sha256)
    return report.page_sha256


def _outreach(sample: SeoSampleReport) -> dict:
    """What the outbox shows of a row's email."""
    return {
        "project": sample.project, "link": report_link(sample), "email": sample.email,
        "held_at": sample.held_at, "approved_at": sample.approved_at, "sent_at": sample.sent_at,
        "follow_up_queued_at": sample.follow_up_queued_at, "followed_up_at": sample.followed_up_at,
        "page_sha256": stored_sha256(sample),
        **({"subject": subject_for(sample), "body": body_for(sample)} if sample.held_at else {}),
    }


#: A project's name: the pipeline's folder.
PROJECT = r"^[a-z0-9][a-z0-9-]{0,63}$"


class ReportUploadSerializer(serializers.Serializer):
    project = serializers.RegexField(PROJECT, max_length=64)
    business = serializers.CharField(max_length=255)
    domain = serializers.CharField(max_length=255, required=False, allow_blank=True)
    report_html = serializers.FileField()

    def validate_report_html(self, value):
        if value.size > MAX_REPORT_BYTES:
            raise serializers.ValidationError("The report page is too large.")
        if not value.name.lower().endswith(".html"):
            raise serializers.ValidationError("The report must be an .html page.")
        return value


class SampleUploadSerializer(ReportUploadSerializer):
    demo_url = serializers.URLField(max_length=500)


class ReportUploadView(APIView):
    """A report page from the pipeline, by shared secret, for a ``HostedReport`` (``model``).

    A new project gets a row and a link; a project already here has its page and details replaced and keeps its
    link, so a link already sent stays good. Nothing is emailed from here. Answers the link. Each kind adds its own
    details (``details``) and anything its answer says of the change (``changed``).
    """

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]
    parser_classes = [MultiPartParser, FormParser]
    model = None
    serializer_class = ReportUploadSerializer

    def details(self, report, data) -> None:
        """The kind's own fields, from the upload."""

    def changed(self, report, before) -> dict:
        """What the answer says of a replaced page, ``before`` being (page, business, domain) as they were."""
        return {}

    def post(self, request):
        upload = self.serializer_class(data=request.data)
        upload.is_valid(raise_exception=True)
        data = upload.validated_data
        report = self.model.objects.filter(project=data["project"]).first()
        created = report is None
        if created:
            report = self.model(project=data["project"])
        before = (stored_sha256(report), report.business, report.domain) if not created else None
        report.business = data["business"]
        report.domain = data.get("domain", "")
        self.details(report, data)
        report.page_sha256 = _upload_sha256(data["report_html"])
        old = report.report_html.name if report.report_html else ""
        report.report_html.save(f"{self.model.FILE_PREFIX}_{data['project']}.html", data["report_html"], save=False)
        extra = self.changed(report, before)
        report.save()
        if old and old != report.report_html.name:
            report.report_html.storage.delete(old)
        return Response(
            {"outcome": "created" if created else "replaced", "link": report_link(report), **extra},
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class SeoSampleUploadView(ReportUploadView):
    """`POST /api/seo/samples/`: a sample's companion report, from ``publish.py`` each time the demos go up, and its
    link (``/reports/<business>-<token>``), as ``ReportUploadView``. A row approved before the server's sample sending
    was retired (2026-12-13) whose page, business or domain changes loses the approval (``held_again``).
    """

    model = SeoSampleReport
    serializer_class = SampleUploadSerializer

    def details(self, report, data) -> None:
        report.demo_url = data["demo_url"]

    def changed(self, report, before) -> dict:
        held_again = bool(before and report.approved_at and not report.sent_at
                          and before != (report.page_sha256, report.business, report.domain))
        if held_again:
            report.approved_at = None
        return {"held_again": held_again}


class SampleHoldSerializer(serializers.Serializer):
    project = serializers.RegexField(PROJECT, max_length=64)
    email = serializers.EmailField(max_length=254)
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

    Logged as a companion report's open is, beside it (``kind`` ``demo``): not the owner (signed in, or the owner's
    mark), previews and crawlers marked, the browser's visitor ID kept, counted only from the email's send on. Public,
    since anyone the link reaches may open the redesign; all it can write is one bounded row against a redesign that
    exists. The counter posts to the site's own address, same-site, so the request carries the site's cookies, the
    answer can set them, and no CORS is opened.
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
        response = Response(status=status.HTTP_204_NO_CONTENT)
        record_open(sample, request, response, SeoSampleOpen.Kind.DEMO,
                    source=source if source in VISIT_SOURCES else "")
        return response


class SeoSampleStatusView(APIView):
    """`GET /api/seo/samples/status/`: every sample with what became of its email, for the sample outbox
    (``outreach.py sync``), since it was sent and by people only (``counted``): the report's opens and the redesign's
    visits, and when last; and the people behind them, by visitor ID. A person who opened the report and visited the
    redesign is one of ``people`` and one of ``people_both``. Rows from before the ID (2026-12-16) are opens and
    visits, never people: ``opens_no_id`` and ``visits_no_id`` say how many."""

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]

    def get(self, request):
        kinds = SeoSampleOpen.Kind.PAGE, SeoSampleOpen.Kind.DEMO
        visited, either = counted(kinds[1]), counted(*kinds)
        no_id = Q(opens__visitor__isnull=True)
        rows = SeoSampleReport.objects.annotate(
            **opened_counts(),
            visit_count=Count("opens", filter=visited, distinct=True),
            last_visited_at=Max("opens__opened_at", filter=visited),
            redesign_people=Count("opens__visitor", filter=visited, distinct=True),
            people=Count("opens__visitor", filter=either, distinct=True),
            visits_no_id=Count("opens", filter=visited & no_id, distinct=True),
        ).order_by("created_at")
        return Response({"samples": [
            {"project": row.project, "sent_at": row.sent_at, "opens": row.open_count,
             "last_opened_at": row.last_opened_at, "demo_visits": row.visit_count,
             "last_visited_at": row.last_visited_at, "people": row.people, "report_people": row.report_people,
             "redesign_people": row.redesign_people,
             "people_both": row.report_people + row.redesign_people - row.people,
             "opens_no_id": row.opens_no_id, "visits_no_id": row.visits_no_id}
            for row in rows
        ]})


class SampleSentSerializer(serializers.Serializer):
    project = serializers.RegexField(PROJECT, max_length=64)
    sent_at = serializers.DateTimeField()

    def validate_sent_at(self, value):
        if value > timezone.now() + timedelta(minutes=5):
            raise serializers.ValidationError("A send cannot be in the future.")
        return value


class ReportSentView(APIView):
    """(``project``, ``sent_at``): the owner sent the email carrying a report's link by hand, at this time, from
    ``outreach.py sent``. The counts start from it (``counted``). A row with no send yet takes it (``set``); the same
    time again is ``unchanged``; another time is refused with 409, the server's own kept (a send already made is not
    moved). 404 for a project not published. ``model`` is the kind of report."""

    throttle_scope = "internal"  # A load limit; access is the shared secret.
    authentication_classes = []
    permission_classes = [IsInternalApiRequest]
    parser_classes = [JSONParser, FormParser]
    model = None

    def post(self, request):
        sent = SampleSentSerializer(data=request.data)
        sent.is_valid(raise_exception=True)
        data = sent.validated_data
        report = self.model.objects.filter(project=data["project"]).first()
        if report is None:
            return Response({"outcome": "unknown", "detail": "No report has this project."},
                            status=status.HTTP_404_NOT_FOUND)
        if report.sent_at is None:
            self.model.objects.filter(pk=report.pk, sent_at__isnull=True).update(sent_at=data["sent_at"])
            return Response({"outcome": "set", "sent_at": data["sent_at"]})
        if report.sent_at == data["sent_at"]:
            return Response({"outcome": "unchanged", "sent_at": report.sent_at})
        return Response({"outcome": "already_sent", "sent_at": report.sent_at}, status=status.HTTP_409_CONFLICT)


class SeoSampleSentView(ReportSentView):
    """`POST /api/seo/samples/sent/`: a sample's email, as ``ReportSentView``."""

    model = SeoSampleReport


_IGNORE_PAGE = """<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive"><title>{title}</title></head>
<body style="font:16px/1.5 system-ui,sans-serif;max-width:36em;margin:3em auto;padding:0 1em">
<h1 style="font-size:1.3em">{title}</h1><p>{text}</p></body></html>"""


class SeoSampleIgnoreMeView(APIView):
    """`GET /api/seo/samples/ignore-me/`, opened once per browser by the owner signed in to the dashboard as staff:
    gives the browser the owner's mark (``report_opens.OWNER_COOKIE``), so its opens of sample reports and visits to
    redesigns are never logged, even once the sign-in has lapsed (owner, 2026-12-16). A plain page says which. A
    browser neither signed in nor marked is told to sign in first and gets nothing. No secret in the address: the
    staff sign-in is the test."""

    throttle_scope = "report"
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        if owners_browser(request) or signed_in_staff(request):
            response = HttpResponse(_IGNORE_PAGE.format(
                title="This browser is marked as yours",
                text="Its opens of sample reports and visits to redesigns are not counted. The mark lasts two "
                     "years from its last use; clearing this site's cookies removes it."),
                content_type="text/html; charset=utf-8")
            mark_owner(response)
        else:
            response = HttpResponse(_IGNORE_PAGE.format(
                title="Not marked",
                text="Sign in to the dashboard in this browser first, then open this page again."),
                content_type="text/html; charset=utf-8", status=403)
        return page_headers(response)
