"""0037's data step: the retired prospect models' content types go, and the messages that named them stay readable."""

from importlib import import_module

import pytest
from django.apps import apps
from django.contrib.admin.models import LogEntry
from django.contrib.auth.models import Permission
from django.contrib.contenttypes.models import ContentType
from freetheplatform.messaging import Message
from freetheplatform.messaging.api.serializers.message import MessageSerializer

from core.tests.factories import UserFactory
from seo.models import SeoSampleReport

pytestmark = pytest.mark.django_db

step = import_module("seo.migrations.0037_retire_prospect_reports").remove_stale_content_types


def test_the_stale_content_types_go_and_their_messages_stay():
    prospect_type = ContentType.objects.create(app_label="seo", model="seoprospect")
    open_type = ContentType.objects.create(app_label="seo", model="seoprospectopen")
    Permission.objects.create(content_type=prospect_type, codename="view_seoprospect", name="Can view")
    user = UserFactory(username="staff", is_staff=True)
    LogEntry.objects.create(user=user, content_type=prospect_type, object_id="7", object_repr="x", action_flag=2)
    pitched = Message.objects.create(to="owner@prospect.com.au", channel="email", message_type="seo_prospect.6",
                                     content_type=prospect_type, object_id=7)
    sample_type = ContentType.objects.get_for_model(SeoSampleReport)
    other = Message.objects.create(to="a@b.com.au", channel="email", message_type="seo_sample",
                                   content_type=sample_type, object_id=3)

    step(apps, None)

    assert not ContentType.objects.filter(pk__in=[prospect_type.pk, open_type.pk]).exists()
    assert not Permission.objects.filter(codename="view_seoprospect").exists()
    assert not LogEntry.objects.filter(object_repr="x").exists()
    pitched.refresh_from_db()
    assert (pitched.content_type_id, pitched.object_id, pitched.to) == (None, None, "owner@prospect.com.au")
    # The Messages dashboard reads the relation: a cleared one is null, not a 500.
    assert MessageSerializer(pitched).data["related"] is None
    other.refresh_from_db()
    assert (other.content_type_id, other.object_id) == (sample_type.pk, 3)


def test_nothing_to_do_when_the_content_types_are_already_gone():
    step(apps, None)
