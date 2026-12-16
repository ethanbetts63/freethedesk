import hmac

from django.conf import settings
from rest_framework.permissions import BasePermission


class IsAffiliate(BasePermission):
    """Signed in and attached to an affiliate account, whatever its status.

    Status is deliberately not checked here: a suspended affiliate still
    reaches the portal to be told where they stand.
    """

    message = "An affiliate account is required."

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and getattr(request.user, "affiliate", None)
        )


class IsInternalApiRequest(BasePermission):
    """The local machine calling the server by shared secret: the podcast finder's upload and the website samples'
    upload, hold, sent date, status and visit counts (``seo/views/samples.py``).

    The header is compared in constant time, and an unset setting denies every
    request rather than matching an empty header. There is no account behind
    it: the endpoint does one thing and the secret is the whole credential.
    """

    def has_permission(self, request, view):
        expected = settings.INTERNAL_API_KEY or ""
        presented = request.headers.get("X-Internal-API-Key", "")
        return bool(expected) and hmac.compare_digest(presented, expected)
