"""The link token every report link ends in (``/reports/<business>-<token>``).

This module held ``SeoProspect``, the prospect report rows, until they were retired on 2026-12-13 (owner). It stays at
this path because migrations 0026 and 0034 import ``new_link_token`` from it (0034 as ``SeoSampleReport.link_token``'s
default), and a migration's imports must keep resolving.
"""

import secrets

#: Ten characters from an alphabet with no 0/o, 1/l/i: a link read out on a call must be typed as heard.
LINK_TOKEN_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"
LINK_TOKEN_LENGTH = 10


def new_link_token() -> str:
    return "".join(secrets.choice(LINK_TOKEN_ALPHABET) for _ in range(LINK_TOKEN_LENGTH))
