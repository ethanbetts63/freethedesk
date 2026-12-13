from django.urls import path

from .views.prospect_upload import UploadProspectsView

# The podcast candidate finder's half of the app, mounted beside `urls.py` from config. Only the upload is left: the
# pitches, their unsubscribe link and the Outreach dashboard were retired on 2026-12-13 (owner).

urlpatterns = [
    # The local machine, by shared secret.
    path("outreach/upload/", UploadProspectsView.as_view(), name="outreach-upload"),
]
