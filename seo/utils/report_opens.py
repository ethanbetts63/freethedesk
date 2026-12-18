"""Who opened a sample's companion report link, and who visited its redesign: one way of logging and one way of
counting (owner, 2026-11-23).

Every open by anyone but the owner is a row (``ReportOpen``: ``SeoSampleOpen``, or ``SeoGbpOpen`` for a Google Business
Profile audit), with where the link came from,
whether a person or a link preview did it, and the browser's anonymous visitor ID (``VISITOR_COOKIE``), so the counts
can tell one person opening four times from four people (owner, 2026-12-16). The owner is a browser signed in to the
dashboard as staff, or one carrying the owner's mark (``OWNER_COOKIE``), which a staff browser is given. The counts
take only people, and only from the email's send on (``counted``): a look before it is the owner checking the page,
or a preview.
"""

import re
import uuid

from django.contrib.auth import get_user_model
from django.db.models import Count, F, Max, Q
from freetheplatform.auth.conf import cookie_names, cookie_secure
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.settings import api_settings
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken

from ..models import ReportOpen

#: Where a link came from, as its ``?s=`` says: the report email, the follow-up, a text during a call, or the
#: dashboard's own copy. Anything else is recorded as nothing.
SOURCES = ("email", "follow-up", "text", "dashboard")

#: A user agent that is a link preview or a crawler, not a person: a text message's preview fetch (iMessage,
#: WhatsApp, Facebook Messenger), a mail client's link scanner, or a monitor. Counted apart on the dashboard.
LIKELY_BOT = re.compile(
    r"bot|crawl|spider|preview|facebookexternalhit|facebot|slack|whatsapp|telegram|discord|skype|curl|wget|"
    r"python-requests|headless|lighthouse|pingdom|uptime|monitor|validator|scan|fetch|http",
    re.IGNORECASE,
)


#: About two years, for both cookies below: long enough that a person who comes back a year on is still one person.
COOKIE_AGE = 2 * 365 * 24 * 60 * 60

#: Marks a browser as the owner's: signed, so no one can make one up. A staff browser gets it at its next open or
#: visit, or from ``/api/seo/samples/ignore-me/``; its opens and visits are then never logged, as a staff browser's
#: are not (owner, 2026-12-16). Never an address: a VPN changes it.
OWNER_COOKIE = "ftd_owner"
OWNER_SALT = "seo.report_opens.owner"

#: An anonymous, random ID for one browser, set at its first open or visit and kept on each row, so the counts are of
#: people as well as opens. Nothing else is in it or tied to it.
VISITOR_COOKIE = "ftd_visitor"
VISITOR_ID = re.compile(r"[0-9a-f]{32}")


def _set_cookie(response, name: str, value: str, signed: bool = False) -> None:
    """First-party, about two years, HttpOnly, Secure (outside DEBUG, as the sign-in cookies), SameSite=Lax."""
    options = {"max_age": COOKIE_AGE, "httponly": True, "secure": cookie_secure(), "samesite": "Lax"}
    if signed:
        response.set_signed_cookie(name, value, salt=OWNER_SALT, **options)
    else:
        response.set_cookie(name, value, **options)


def mark_owner(response) -> None:
    """Give the browser the owner's mark, or renew it for another two years."""
    _set_cookie(response, OWNER_COOKIE, "1", signed=True)


def owners_browser(request) -> bool:
    """Whether the browser carries the owner's mark, signed by this server and not older than two years."""
    return request.get_signed_cookie(OWNER_COOKIE, default=None, salt=OWNER_SALT, max_age=COOKIE_AGE) == "1"


def signed_in_staff(request) -> bool:
    """Whether the browser is signed in to the dashboard as staff: a live access cookie, or the refresh cookie that
    outlasts it (an hour against seven days). The cookies are the site's own, so the report's link carries them."""
    for name, token_class in zip(cookie_names(), (AccessToken, RefreshToken)):
        raw = request.COOKIES.get(name)
        if not raw:
            continue
        try:
            token = token_class(raw)
            if token_class is RefreshToken:
                token.check_blacklist()
        except TokenError:
            continue
        user_id = token.get(api_settings.USER_ID_CLAIM)
        if get_user_model().objects.filter(pk=user_id, is_active=True, is_staff=True).exists():
            return True
    return False


def record_open(report, request, response, kind: str = ReportOpen.Kind.PAGE,
                source: str | None = None) -> ReportOpen | None:
    """One row per open of ``report`` (a sample): when, of what, where the link came from, whether a person or a
    preview did it, and which browser. ``source`` unset reads the link's own ``?s=``. ``response`` is the one the
    view answers with: it carries the cookies.

    The owner's own looks are not opens: none is logged for a browser signed in as staff (owner, 2026-11-12) or
    carrying the owner's mark (owner, 2026-12-16), and either way the mark is set or renewed. The sign-in and the
    mark are the test, not the address, which a VPN changes. Any other browser without a visitor ID is given one."""
    if owners_browser(request) or signed_in_staff(request):
        mark_owner(response)
        return None
    visitor = request.COOKIES.get(VISITOR_COOKIE, "")
    if not VISITOR_ID.fullmatch(visitor):
        visitor = uuid.uuid4().hex
        _set_cookie(response, VISITOR_COOKIE, visitor)
    if source is None:
        source = request.GET.get("s", "")[:20]
        source = source if source in SOURCES else ""
    user_agent = request.META.get("HTTP_USER_AGENT", "")[:300]
    return report.opens.create(
        kind=kind,
        source=source,
        user_agent=user_agent,
        likely_bot=not user_agent or bool(LIKELY_BOT.search(user_agent)),
        visitor=visitor,
    )


def counted(*kinds: str) -> Q:
    """The opens of these kinds that the counts take, as a filter on a report queryset's ``opens``: by a person
    (previews and crawlers left out), and at or after the email went. A report not yet sent has none (owner,
    2026-11-14)."""
    return Q(opens__likely_bot=False, opens__opened_at__gte=F("sent_at"), opens__kind__in=kinds)


def opened_counts() -> dict:
    """The counts of a report's page opens, as annotations on a queryset of one kind of report (``counted``): opens
    by people since the email went (``open_count``), the last of them, the people behind them (``report_people``), and
    the opens from before the visitor ID (``opens_no_id``), which are never people."""
    opened = counted(ReportOpen.Kind.PAGE)
    return {
        "open_count": Count("opens", filter=opened, distinct=True),
        "last_opened_at": Max("opens__opened_at", filter=opened),
        "report_people": Count("opens__visitor", filter=opened, distinct=True),
        "opens_no_id": Count("opens", filter=opened & Q(opens__visitor__isnull=True), distinct=True),
    }
