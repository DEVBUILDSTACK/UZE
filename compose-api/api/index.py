"""Vercel Python-runtime entry point for the UZEMARKETS composition layer.

Staged 2026-12-22 (Phase 4 staging — NOT deployed). Adapted from the
service's own run line in services/compose/src/app.py:

    PYTHONPATH=src:src/generated uvicorn app:app --port 8100

Vercel's Python runtime serves the ASGI `app` object exported here.
The service source lives in ../src exactly as it stands in
services/compose/src; this file only reproduces its sys.path layout.
"""

import os
import sys

_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for _p in (os.path.join(_ROOT, "src"), os.path.join(_ROOT, "src", "generated")):
    if _p not in sys.path:
        sys.path.insert(0, _p)

from app import app  # noqa: E402  (services/compose/src/app.py: app = create_app())
