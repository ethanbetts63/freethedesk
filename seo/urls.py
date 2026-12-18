from django.urls import path

from .views.samples import (
    SeoSampleHoldView,
    SeoSampleIgnoreMeView,
    SeoSampleSentView,
    SeoSampleStatusView,
    SeoSampleUploadView,
    SeoSampleVisitView,
)
from .views.gbp_reports import SeoGbpSentView, SeoGbpStatusView, SeoGbpUploadView
from .views.reports import SeoGbpReportPageView
from .views.call_request import (
    AdminSeoCallRequestDetailView,
    AdminSeoCallRequestListView,
    SeoCallRequestView,
)

from .views import (
    SeoReportPageView,
    AdminSeoSetupStepView,
    AdminSeoSubscriberDetailView,
    AdminSeoSubscriberListView,
    SeoAccountView,
    SeoCheckoutStatusView,
    SeoOnboardingView,
    SeoRegistrationView,
    SeoSetupMarkView,
    SeoSetupView,
)


urlpatterns = [
    # A request from the site to be rung back about SEO.
    path("seo/calls/", SeoCallRequestView.as_view(), name="seo-call-request"),
    path("seo/signup/", SeoRegistrationView.as_view(), name="seo-signup"),
    path(
        "seo/checkout/<str:reference>/",
        SeoCheckoutStatusView.as_view(),
        name="seo-checkout-status",
    ),
    path("seo/me/", SeoAccountView.as_view(), name="seo-account"),
    path("seo/onboarding/", SeoOnboardingView.as_view(), name="seo-onboarding"),
    path("seo/setup/", SeoSetupView.as_view(), name="seo-setup"),
    path("seo/setup/<str:key>/mark/", SeoSetupMarkView.as_view(), name="seo-setup-mark"),
    # The pipeline, by shared secret: a sample's companion report, from publish.py or render_companion.py, for its link.
    path("seo/samples/", SeoSampleUploadView.as_view(), name="seo-sample-upload"),
    # The same secret: a published sample put in the outbox with its contact, held; the email itself goes by hand.
    path("seo/samples/hold/", SeoSampleHoldView.as_view(), name="seo-sample-hold"),
    # The same secret: when the owner sent a sample's email by hand, from outreach.py sent; the counts start from it.
    path("seo/samples/sent/", SeoSampleSentView.as_view(), name="seo-sample-sent"),
    # The same secret: every sample's opens and redesign visits since its email, for the sample outbox.
    path("seo/samples/status/", SeoSampleStatusView.as_view(), name="seo-sample-status"),
    # Public: a visit to a sample's redesign, from the counter on the samples site's pages.
    path("seo/samples/visit/", SeoSampleVisitView.as_view(), name="seo-sample-visit"),
    # Staff sign-in: marks the browser as the owner's, so its opens and visits are never logged. Once per browser.
    path("seo/samples/ignore-me/", SeoSampleIgnoreMeView.as_view(), name="seo-sample-ignore-me"),
    # The report's link, which the site serves at /reports/<business>-<token>: the page. No sign-in; the
    # token at the end is the key (``report_page.report_key``).
    path("seo/r/<str:key>/", SeoReportPageView.as_view(), name="seo-report-page"),
    # Google Business Profile audits, hosted as the samples' reports are (owner, 2026-12-18). The pipeline, by the
    # same secret: an audit's page, from publish.py --gbp, for its link; when its link was sent by hand; its opens.
    path("seo/gbp-reports/", SeoGbpUploadView.as_view(), name="seo-gbp-upload"),
    path("seo/gbp-reports/sent/", SeoGbpSentView.as_view(), name="seo-gbp-sent"),
    path("seo/gbp-reports/status/", SeoGbpStatusView.as_view(), name="seo-gbp-status"),
    # The audit's link, which the site serves at /gbp-report/<business>-<token>: the page, as /reports/ above.
    path("seo/g/<str:key>/", SeoGbpReportPageView.as_view(), name="seo-gbp-report-page"),
    # Staff: the call-back requests, and one request.
    path("admin/seo/calls/", AdminSeoCallRequestListView.as_view(), name="admin-seo-call-list"),
    path("admin/seo/calls/<int:pk>/", AdminSeoCallRequestDetailView.as_view(), name="admin-seo-call-detail"),
    path("admin/seo/", AdminSeoSubscriberListView.as_view(), name="admin-seo-list"),
    path("admin/seo/<int:pk>/", AdminSeoSubscriberDetailView.as_view(), name="admin-seo-detail"),
    path(
        "admin/seo/<int:pk>/setup/<str:key>/",
        AdminSeoSetupStepView.as_view(),
        name="admin-seo-setup-step",
    ),
]
