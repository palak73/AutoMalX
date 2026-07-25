"""
Rate limiting via slowapi (a FastAPI-friendly wrapper around `limits`).

Applied per-IP to auth endpoints to blunt credential-stuffing and brute
-force attempts. Later modules (file upload) will reuse `limiter` with a
looser bucket.
"""
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
