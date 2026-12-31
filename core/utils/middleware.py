import ipaddress
import logging

from django.conf import settings
from django.db import connection
from django.http import HttpResponse


logger = logging.getLogger(__name__)


class NoCacheApiMiddleware:
    """Prevent authenticated and personally identifying API data being cached.

    A view serving a file meant for anyone to fetch and keep (a report link's preview picture, which chat and
    text apps fetch apart from the page) says so itself with a ``public`` Cache-Control, and is left alone.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if request.path.startswith("/api/") and "public" not in response.get("Cache-Control", "").split(", "):
            response["Cache-Control"] = "no-store, private"
        return response


#: ``request.META`` key Cloudflare sets on every request it proxies.
CF_CONNECTING_IP = "HTTP_CF_CONNECTING_IP"
#: Where the replaced values are kept, for a log line that wants the hop too.
CF_REMOTE_ADDR = "FTD_CF_REMOTE_ADDR"
CF_FORWARDED_FOR = "FTD_CF_FORWARDED_FOR"


class UpCheckMiddleware:
    """``GET /up``: the deploy tool's health check on the OVH server. First in ``MIDDLEWARE``.

    kamal-proxy calls each new container on its own address before switching traffic to it, so the ``Host`` it
    sends is not one ``ALLOWED_HOSTS`` names, and Django's host check would answer 400 and fail every deploy.
    Answering here, before anything calls ``request.get_host()``, avoids that. The answer runs ``SELECT 1``: a
    container with wrong database settings answers 503 and never goes live, and the old one keeps serving.

    Not for the public. A request through Cloudflare always carries ``CF-Connecting-IP``, which a visitor cannot
    remove, so such a request falls through to the URLconf and gets its 404. ``/api/health/`` stays the uptime
    monitor's address. See ``../freetheplatform/_docs/deployment-standard.md``.
    """

    PATH = "/up"

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.path_info == self.PATH and request.method in ("GET", "HEAD") and CF_CONNECTING_IP not in request.META:
            return self._answer()
        return self.get_response(request)

    @staticmethod
    def _answer():
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()
        except Exception as exc:  # Anything at all means "not ready": the deploy must not switch to it.
            # A warning, not a traceback: kamal-proxy asks every two seconds while a container starts.
            logger.warning("/up: database unreachable: %s", exc.__class__.__name__)
            return HttpResponse("database unreachable\n", status=503, content_type="text/plain")
        return HttpResponse("ok\n", content_type="text/plain")


def apply_cloudflare_client(request):
    """Make Cloudflare's ``CF-Connecting-IP`` the request's address. Returns it, or ``None``.

    Cloudflare sets the header to the address that connected to it, overwriting anything the visitor sent. On the
    OVH server only Cloudflare can reach Django at all (the tunnel opens no port), so the header is the visitor's
    address; ``X-Forwarded-For`` there is the visitor's own header with two hops appended, of a length the visitor
    chooses. Rewriting ``REMOTE_ADDR``, ``X-Forwarded-For`` and ``X-Real-IP`` to the one address makes DRF's
    ``get_ident`` and ``freetheplatform.security.client_ip`` agree on it at ``NUM_PROXIES = 1``, the way
    ``ForwardedClientMiddleware`` does for a verified forwarded address.
    """
    meta = request.META
    claimed = meta.get(CF_CONNECTING_IP)
    if not claimed:
        return None
    try:
        address = str(ipaddress.ip_address(claimed.strip()))
    except ValueError:
        logger.warning("Ignored CF-Connecting-IP %r: not an IP address.", claimed[:64])
        return None
    meta[CF_REMOTE_ADDR] = meta.get("REMOTE_ADDR", "")
    meta[CF_FORWARDED_FOR] = meta.get("HTTP_X_FORWARDED_FOR", "")
    meta["REMOTE_ADDR"] = address
    meta["HTTP_X_FORWARDED_FOR"] = address
    meta["HTTP_X_REAL_IP"] = address
    return address


class CloudflareClientMiddleware:
    """Trust ``CF-Connecting-IP`` when ``TRUST_CF_CONNECTING_IP`` is on; do nothing otherwise.

    On only behind Cloudflare Tunnel (the OVH server sets ``TRUST_CF_CONNECTING_IP=true``). On PythonAnywhere,
    where ``api.`` is DNS-only and anybody can send the header, it stays off. Place it before
    ``ForwardedClientMiddleware``, so a Server Action's verified ``X-FTP-Client-IP`` still wins: the Worker's own
    calls reach Cloudflare from the Worker, and their ``CF-Connecting-IP`` is not the visitor's.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if getattr(settings, "TRUST_CF_CONNECTING_IP", False):
            apply_cloudflare_client(request)
        return self.get_response(request)
