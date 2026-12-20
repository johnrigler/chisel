"""Reject withdrawn record identifiers before network or custody I/O."""
from hashlib import sha256
import re
from urllib.parse import unquote

_PREFIX = "chisel-restriction-v1:"
_WITHDRAWN = frozenset({"5bd022144af5c5a045aa333a8fad82b9870027ff13b74a77510040c6129c8dd4"})
_IDENTIFIER = re.compile(r"(?<![0-9a-f])(?:0x)?([0-9a-f]{64})(?![0-9a-f])", re.I)


class ContentUnavailable(ValueError):
    """Public error deliberately omits record identity."""


def restricted(*values):
    for value in values:
        if not isinstance(value, str):
            continue
        for _ in range(3):
            if any(sha256((_PREFIX + hit.group(1).lower()).encode("ascii")).hexdigest() in _WITHDRAWN
                   for hit in _IDENTIFIER.finditer(value)):
                return True
            decoded = unquote(value)
            if decoded == value:
                break
            value = decoded
    return False


def require_available(*values):
    if restricted(*values):
        raise ContentUnavailable("Content unavailable.")
