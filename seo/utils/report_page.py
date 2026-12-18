"""The parts of a report page that are the site's: its address, the robots meta, the link-preview tags, the strip over
it, the site's footer and the headers. The report itself is a ``HostedReport``: a sample's companion report at
``freethedesk.com.au/reports/<business>-<token>`` (``SeoSampleReport``, ``sample_links``), a plugin preview's and a
full build's alike, or a Google Business Profile audit at ``/gbp-report/<business>-<token>`` (``SeoGbpReport``,
``gbp_links``; owner, 2026-12-18).

The business's name leads the address so it reads as the business's own page; the token after it is the key,
unguessable, and the page is noindexed and linked from nowhere (owner, 2026-11-06). The prospect reports that shared
the address were retired on 2026-12-13 (owner).
"""

from datetime import date
from html import escape

from django.utils.text import slugify

from core.utils.urls import site_url

#: The most of the business's name the address carries, so a long trading name does not swallow the token.
NAME_LENGTH = 60


def token_of(key: str) -> str:
    """The token out of a link's path segment: what follows the last hyphen (the token's alphabet has none), or
    the whole segment for a link from before the name was added."""
    return key.rsplit("-", 1)[-1]


def report_key(report) -> str:
    """The last part of a report's address: the business's name, then the token."""
    name = slugify(report.business)[:NAME_LENGTH].strip("-")
    return f"{name}-{report.link_token}" if name else report.link_token


def report_link(report) -> str:
    """A report's address on the site: ``/<LINK_PATH>/<business>-<token>``."""
    return f"{site_url()}/{report.LINK_PATH}/{report_key(report)}"


#: The picture a chat or text app shows beside the link: the site's own.
PREVIEW_IMAGE = "/og-images/og-default.webp"


ROBOTS = '<meta name="robots" content="noindex, nofollow, noarchive">'

# The strip over the report and the site's footer: the only parts of the page that are the site's rather than the
# report's. Inline, prefixed, and small, so the report's own stylesheet is left alone. The footer is the site's own, in
# plain CSS (Footer.tsx and SiteFooter.tsx are its source), without the canvas.
_STYLE = """<style>
.ftd-bar{position:sticky;top:0;z-index:9;display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:8px 16px;background:#09121b;color:#fff;font:500 12.5px/1.4 Archivo,"Helvetica Neue",Arial,sans-serif}
.ftd-bar a{display:inline-flex;align-items:center;gap:5px;color:#fff;text-decoration:none;font-weight:600;white-space:nowrap}
.ftd-bar svg{width:13px;height:13px;flex:none;fill:currentColor}
.ftd-bar a.ftd-bar__cta{margin-left:auto;padding:5px 12px;border-radius:999px;background:#2473c6;font-weight:700}
.ftd-bar a.ftd-bar__cta:hover{background:#1a5fa8}
.ftd-foot{position:relative;padding:64px 0 24px;background:#fff;color:#09121b;font-family:Archivo,"Helvetica Neue",Arial,sans-serif;background-image:linear-gradient(to top,#fff 0%,transparent 20%),linear-gradient(to right,#fff 0%,transparent 14%),linear-gradient(to left,#fff 0%,transparent 14%),linear-gradient(rgba(17,70,126,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(17,70,126,.035) 1px,transparent 1px);background-size:100% 100%,100% 100%,100% 100%,64px 64px,64px 64px;background-repeat:no-repeat,no-repeat,no-repeat,repeat,repeat}
.ftd-foot__shell{max-width:1240px;margin:0 auto;padding:0 24px}
.ftd-foot__grid{display:grid;grid-template-columns:minmax(0,1fr);gap:40px}
.ftd-foot__mark{font:900 1.35rem/1 Arial,Helvetica,sans-serif;letter-spacing:-.085em;color:#09121b;text-decoration:none}
.ftd-foot__the{color:#1a5fa8}.ftd-foot__dot{color:#2473c6}
.ftd-foot__brand p{max-width:360px;margin:20px 0 0;font-size:.95rem;line-height:1.6;color:#405164}
.ftd-foot__col{display:flex;flex-direction:column;font-size:.88rem;line-height:1.5}
.ftd-foot__col a,.ftd-foot__col>span{display:flex;align-items:center;min-height:44px;color:#405164;text-decoration:none;overflow-wrap:anywhere}
.ftd-foot__col a:hover{color:#2473c6}
.ftd-foot__eyebrow{display:block;margin:0 0 6px;font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#718498}
.ftd-foot__eyebrow--later{margin-top:20px}
.ftd-foot__hours{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;color:#405164}
.ftd-foot__hours dt{font-weight:600;color:#405164}.ftd-foot__hours dd{margin:0;white-space:nowrap}
.ftd-foot__legal{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:48px;padding-top:20px;border-top:1px solid #d3dbe4;font-size:.78rem;color:#718498}
@media (min-width:640px){.ftd-foot__grid{grid-template-columns:1fr 1fr}.ftd-foot__brand{grid-column:1/-1}}
@media (min-width:1024px){.ftd-foot__grid{grid-template-columns:minmax(0,1.4fr) repeat(4,minmax(0,1fr))}.ftd-foot__brand{grid-column:auto}.ftd-foot__col{gap:10px}.ftd-foot__col a,.ftd-foot__col>span{display:inline;min-height:0}.ftd-foot__legal{flex-direction:row;justify-content:space-between;align-items:center;gap:0}}
</style>"""

_PHONE_ICON = (
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25'
    " 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4"
    ' 0 0 0 .6 3.6 1 1 0 0 1-.25 1z"/></svg>'
)
_MAIL_ICON = (
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1'
    " 1 0 0 1 1-1zm1 2.6V18h16V7.6l-8 5.4zm.9-.6L12 11.6 19.1 7z\"/></svg>"
)

# The site's footer, as Footer.tsx sets it: the wordmark and the standing copy, how to reach us, where and when,
# the pages, the suburb pages, the terms, then the legal line. The lists mirror siteConfig.ts (FOOTER_NAVIGATION,
# SUBURB_NAVIGATION, OPENING_HOURS).
_EXPLORE = (
    ("/website-development", "Website development"),
    ("/wordpress-web-design-perth", "WordPress website redesign"),
    ("/tradie-web-design-perth", "Tradie web design"),
    ("/seo", "SEO audits"),
    ("/automation", "Automation"),
    ("/dealers", "Dealerships"),
    ("/licensing", "Online licensing"),
    ("/guides", "SEO &amp; website guides"),
    ("/affiliates", "Affiliate program"),
    ("/contact", "Contact"),
)
_SUBURBS = (
    ("/web-design-inglewood", "Web design Inglewood"),
    ("/web-design-kingsley", "Web design Kingsley"),
    ("/web-design-mirrabooka", "Web design Mirrabooka"),
    ("/web-design-noranda", "Web design Noranda"),
    ("/web-design-subiaco", "Web design Subiaco"),
)
_TERMS = (
    ("/legal/privacy", "Privacy policy"),
    ("/legal/dealer-subscription-terms", "Dealer subscription terms"),
    ("/legal/customer-terms", "Customer terms"),
    ("/legal/seo-audit-terms", "SEO audit terms"),
    ("/legal/affiliate-program-terms", "Affiliate program terms"),
    ("/legal/web-development-terms", "Web development terms"),
)
_WEEK = ("Mon", "Tue", "Wed", "Thu", "Fri")


def _links(rows) -> str:
    return "".join(f'<a href="{href}">{label}</a>' for href, label in rows)


def site_footer() -> str:
    hours = "".join(f"<dt>{day}</dt><dd>9:00 AM – 5:00 PM</dd>" for day in _WEEK)
    return (
        '<footer class="ftd-foot"><div class="ftd-foot__shell ftd-foot__grid">'
        '<div class="ftd-foot__brand"><a class="ftd-foot__mark" href="/">free<span class="ftd-foot__the">the</span>'
        'desk<span class="ftd-foot__dot">.</span></a>'
        "<p>Websites, web applications, automation and SEO audits for Perth businesses, built by a Perth development "
        "team with years of hands-on experience.</p></div>"
        '<div class="ftd-foot__col"><b class="ftd-foot__eyebrow">Contact</b>'
        '<a href="tel:+61423853830">0423 853 830</a><a href="mailto:hello@freethedesk.com.au">hello@freethedesk.com.au</a>'
        '<b class="ftd-foot__eyebrow ftd-foot__eyebrow--later">Based in</b><span>Perth, Western Australia</span>'
        f'<b class="ftd-foot__eyebrow ftd-foot__eyebrow--later">Hours</b><dl class="ftd-foot__hours">{hours}</dl></div>'
        f'<div class="ftd-foot__col"><b class="ftd-foot__eyebrow">Explore</b>{_links(_EXPLORE)}</div>'
        f'<div class="ftd-foot__col"><b class="ftd-foot__eyebrow">Suburbs</b>{_links(_SUBURBS)}</div>'
        f'<div class="ftd-foot__col"><b class="ftd-foot__eyebrow">Terms &amp; policies</b>{_links(_TERMS)}</div>'
        '</div><div class="ftd-foot__shell ftd-foot__legal">'
        f"<span>&copy; {date.today().year} freethedesk</span><span>ABN 11 493 753 896</span>"
        "<span>Perth-based, with clients across Australia</span></div></footer>"
    )


def _preview_tags(report, title: str, line: str) -> str:
    title, line = escape(title), escape(line)
    image = escape(f"{site_url()}{PREVIEW_IMAGE}")
    url = escape(report_link(report))
    return "\n".join((
        f'<meta property="og:title" content="{title}">',
        f'<meta property="og:description" content="{line}">',
        f'<meta property="og:image" content="{image}">',
        f'<meta property="og:url" content="{url}">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="freethedesk">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{title}">',
        f'<meta name="twitter:description" content="{line}">',
    ))


def _bar(button: tuple[str, str] | None) -> str:
    """The strip over the report: how to reach us, and the report's own button (its address and words) if it has
    one."""
    cta = ""
    if button:
        href, label = button
        cta = (f'<a class="ftd-bar__cta" href="{escape(href, quote=True)}" target="_blank" rel="noopener">'
               f"{escape(label)}</a>")
    return (
        '<div class="ftd-bar">'
        f'<a href="tel:+61423853830">{_PHONE_ICON}0423 853 830</a>'
        f'<a href="mailto:analytics@freethedesk.com.au">{_MAIL_ICON}analytics@freethedesk.com.au</a>'
        f"{cta}</div>"
    )


def report_document(report, document: str, title: str, line: str, button: tuple[str, str] | None = None) -> str:
    """The report's HTML with the robots meta and the link-preview tags (``title``, ``line``) in its head, the strip
    over it and the site's footer last. The report's own file is left as it was uploaded; this is added as it is
    served."""
    document = document.replace("<head>", f"<head>\n{ROBOTS}\n{_preview_tags(report, title, line)}\n{_STYLE}", 1)
    document = document.replace("<body>", "<body>\n" + _bar(button), 1)
    foot = document.rfind("</body>")
    tail = site_footer() + "\n"
    return document[:foot] + tail + document[foot:] if foot >= 0 else document + tail


def page_headers(response):
    """A page for one reader: never indexed, never cached by anything between, never a referrer."""
    response["X-Robots-Tag"] = "noindex, nofollow, noarchive"
    response["Cache-Control"] = "private, no-store"
    response["Referrer-Policy"] = "no-referrer"
    return response
