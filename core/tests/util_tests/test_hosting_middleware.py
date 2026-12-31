"""The OVH server's middleware: the deploy health check and Cloudflare's client address."""

from unittest import mock

import pytest
from django.http import HttpResponse
from django.test import RequestFactory, override_settings

from core.checks import check_cloudflare_client
from core.utils.middleware import CloudflareClientMiddleware, UpCheckMiddleware
from freetheplatform.security import client_ip

CLOUDFLARE = "core.utils.middleware.CloudflareClientMiddleware"
FORWARDED = "freetheplatform.security.proxy.ForwardedClientMiddleware"


def _up(request):
    return UpCheckMiddleware(lambda request: HttpResponse("from the view", status=404))(request)


# --- /up ---------------------------------------------------------------------


@pytest.mark.django_db
def test_up_answers_ok_whatever_the_host():
    """kamal-proxy calls the container by its address, a Host that ALLOWED_HOSTS never names."""
    response = _up(RequestFactory().get("/up", HTTP_HOST="172.18.0.5:8000"))
    assert response.status_code == 200
    assert response.content == b"ok\n"


def test_up_answers_503_when_the_database_is_unreachable():
    with mock.patch("core.utils.middleware.connection.cursor", side_effect=RuntimeError("no database")):
        response = _up(RequestFactory().get("/up"))
    assert response.status_code == 503


def test_up_through_cloudflare_is_left_to_the_urlconf():
    """The public never reaches it: Cloudflare always adds CF-Connecting-IP."""
    response = _up(RequestFactory().get("/up", HTTP_CF_CONNECTING_IP="203.0.113.9"))
    assert response.content == b"from the view"


def test_other_paths_and_methods_pass_through():
    assert _up(RequestFactory().get("/up/")).content == b"from the view"
    assert _up(RequestFactory().post("/up")).content == b"from the view"


# --- CF-Connecting-IP -----------------------------------------------------------


def _address_after(**headers):
    seen = {}

    def view(request):
        seen["ip"] = client_ip(request)
        seen["meta"] = request.META
        return HttpResponse()

    request = RequestFactory().get("/api/health/", REMOTE_ADDR="172.18.0.3", **headers)
    CloudflareClientMiddleware(view)(request)
    return seen["ip"], seen["meta"]


@override_settings(TRUST_CF_CONNECTING_IP=True)
def test_trusted_header_becomes_the_address_everyone_reads():
    ip, meta = _address_after(
        HTTP_CF_CONNECTING_IP="203.0.113.9",
        HTTP_X_FORWARDED_FOR="1.2.3.4, 203.0.113.9, 172.18.0.4",
    )
    assert ip == "203.0.113.9"
    assert meta["REMOTE_ADDR"] == meta["HTTP_X_FORWARDED_FOR"] == meta["HTTP_X_REAL_IP"] == "203.0.113.9"
    assert meta["FTD_CF_REMOTE_ADDR"] == "172.18.0.3"


@override_settings(TRUST_CF_CONNECTING_IP=True)
def test_padding_x_forwarded_for_cannot_mint_a_new_bucket():
    first, _ = _address_after(HTTP_CF_CONNECTING_IP="203.0.113.9", HTTP_X_FORWARDED_FOR="9.9.9.9")
    second, _ = _address_after(HTTP_CF_CONNECTING_IP="203.0.113.9", HTTP_X_FORWARDED_FOR="8.8.8.8, 7.7.7.7")
    assert first == second == "203.0.113.9"


@override_settings(TRUST_CF_CONNECTING_IP=True)
def test_an_unparseable_header_is_ignored():
    ip, _ = _address_after(HTTP_CF_CONNECTING_IP="not-an-address")
    assert ip == "172.18.0.3"


@override_settings(TRUST_CF_CONNECTING_IP=False)
def test_untrusted_the_header_changes_nothing():
    """Without Cloudflare in front, anybody can send CF-Connecting-IP."""
    ip, meta = _address_after(HTTP_CF_CONNECTING_IP="203.0.113.9")
    assert ip == "172.18.0.3"
    assert "FTD_CF_REMOTE_ADDR" not in meta


# --- the deploy check ----------------------------------------------------------


@override_settings(TRUST_CF_CONNECTING_IP=True)
def test_settings_as_shipped_pass_the_check():
    assert check_cloudflare_client(None) == []


@override_settings(TRUST_CF_CONNECTING_IP=True, MIDDLEWARE=[FORWARDED])
def test_trust_without_the_middleware_warns():
    assert [w.id for w in check_cloudflare_client(None)] == ["core.W001"]


@override_settings(TRUST_CF_CONNECTING_IP=True, MIDDLEWARE=[FORWARDED, CLOUDFLARE])
def test_the_middleware_after_the_forwarded_one_warns():
    assert [w.id for w in check_cloudflare_client(None)] == ["core.W002"]


@override_settings(TRUST_CF_CONNECTING_IP=False, MIDDLEWARE=[])
def test_off_means_no_check():
    assert check_cloudflare_client(None) == []
