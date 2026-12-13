"""Taking uploaded entries from the podcast candidate finder into the prospect table."""

from django.db import IntegrityError, transaction
from django.db.models import Count
from freetheplatform.messaging import is_suppressed

from ..models import PodcastProspect
from .names import first_name

# The pitch versions a new row is spread across. The pitches were retired on 2026-12-13 (owner) and the column kept,
# so a row still gets one; B was paused before then and is never given.
ACTIVE_VERSIONS = [PodcastProspect.Version.A, PodcastProspect.Version.C]


def next_version() -> str:
    """The active version with the fewest prospects, so the lists stay level."""
    counts = {
        row["version"]: row["n"]
        for row in PodcastProspect.objects.values("version").annotate(n=Count("id"))
    }
    return min(ACTIVE_VERSIONS, key=lambda v: (counts.get(v, 0), ACTIVE_VERSIONS.index(v)))


def create_prospect(entry: dict) -> tuple[str, PodcastProspect | None]:
    """One uploaded entry: ``(outcome, prospect)``.

    Outcomes: ``created``, ``already_known`` (a prospect with this address
    exists), ``suppressed`` (messaging would never deliver to it, so there is
    no point holding it).
    """
    email = entry["email"].strip().lower()
    if PodcastProspect.objects.filter(email=email).exists():
        return "already_known", None
    if is_suppressed(email):
        return "suppressed", None
    try:
        with transaction.atomic():
            prospect = PodcastProspect.objects.create(
                **{**entry, "email": email},
                first_name=first_name(entry.get("host_name", "")),
                version=next_version(),
            )
    except IntegrityError:
        # Two uploads of the same address in one batch; the first one won.
        return "already_known", None
    return "created", prospect
