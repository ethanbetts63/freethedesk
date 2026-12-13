"""The prospect reports retired (owner, 2026-12-13): their rows, their opens and the call request's link to them go,
and so do the two models' content types.

The content types go in the same step because the message log keeps every prospect email, related to its prospect by a
generic relation. A content type whose model no longer exists makes ``Message.content_object`` raise on Django 6.0,
so the Messages dashboard would answer 500 for each of those messages. Here the messages are kept and their relation
is cleared (``related`` then reads null); the two models' permissions and admin log rows are deleted; any other row
that points at the content types has its pointer cleared. Nothing is deleted from the message log.
"""

from django.db import migrations

GONE = ("seoprospect", "seoprospectopen")


def remove_stale_content_types(apps, schema_editor):
    ContentType = apps.get_model("contenttypes", "ContentType")
    Permission = apps.get_model("auth", "Permission")
    LogEntry = apps.get_model("admin", "LogEntry")

    stale = ContentType.objects.filter(app_label="seo", model__in=GONE)
    ids = list(stale.values_list("pk", flat=True))
    if not ids:
        return

    LogEntry.objects.filter(content_type_id__in=ids).delete()
    Permission.objects.filter(content_type_id__in=ids).delete()

    # The message log, and any other row that names one of the content types: kept, its pointer cleared.
    for model in apps.get_models():
        if model in (Permission, LogEntry):
            continue
        for field in model._meta.concrete_fields:
            remote = getattr(field, "related_model", None)
            if not field.many_to_one or remote is None or remote._meta.label_lower != "contenttypes.contenttype":
                continue
            if not field.null:
                raise RuntimeError(f"{model._meta.label}.{field.name} names a retired content type; it cannot be cleared.")
            changes = {field.attname: None}
            # A generic relation's object id goes with its content type (``content_type`` and ``object_id``,
            # ``related_content_type`` and ``related_object_id``): it means nothing without one.
            object_id = field.name.replace("content_type", "object_id")
            if any(f.name == object_id and f.null for f in model._meta.concrete_fields):
                changes[object_id] = None
            rows = model._base_manager.filter(**{f"{field.attname}__in": ids})
            rows.update(**changes)

    stale.delete()


class Migration(migrations.Migration):

    dependencies = [
        ("seo", "0036_sample_opens"),
        ("contenttypes", "0002_remove_content_type_name"),
        ("auth", "0012_alter_user_first_name_max_length"),
        ("admin", "0003_logentry_add_action_flag_choices"),
        # Every model with a content type pointer, so each is in the state the data step reads.
        ("ftp_messaging", "0004_message_attachments"),
        ("ftp_invoicing", "0003_drop_conditional_number_constraint"),
        ("ftp_agreements", "0001_initial"),
        ("ftp_payments", "0002_discounts"),
    ]

    operations = [
        migrations.RemoveField(
            model_name="seocallrequest",
            name="prospect",
        ),
        migrations.DeleteModel(
            name="SeoProspectOpen",
        ),
        migrations.DeleteModel(
            name="SeoProspect",
        ),
        migrations.RunPython(remove_stale_content_types, migrations.RunPython.noop),
    ]
