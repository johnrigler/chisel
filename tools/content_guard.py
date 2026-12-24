"""Generated fingerprint snapshot of Chisel Content Guard v2; reject before I/O."""
from hashlib import sha256
import re
from urllib.parse import unquote

_PREFIX = "chisel-restriction-v1:"
_WITHDRAWN = frozenset({"066a234e467ca9d9910bfdbffb4320f43e8fc6e355361977be27907069509ad0"})
def _prefix_index(fingerprints):
    index = {}
    for fingerprint in fingerprints:
        index.setdefault(fingerprint[:8], set()).add(fingerprint)
    return index


_LOOKUP = _prefix_index(_WITHDRAWN)


def _matched(identifier):
    digest = sha256(sha256((_PREFIX + identifier.lower()).encode("ascii")).digest()).hexdigest()
    return digest in _LOOKUP.get(digest[:8], ())


_IDENTIFIER = re.compile(r"(?<![0-9a-f])(?:0x)?([0-9a-f]{64})(?![0-9a-f])", re.I)


class ContentUnavailable(ValueError):
    """Public error deliberately omits record identity."""


def restricted(*values):
    for value in values:
        if not isinstance(value, str):
            continue
        for _ in range(3):
            if any(_matched(hit.group(1)) for hit in _IDENTIFIER.finditer(value)):
                return True
            decoded = unquote(value)
            if decoded == value:
                break
            value = decoded
    return False


def require_available(*values):
    if restricted(*values):
        raise ContentUnavailable("Content unavailable.")
