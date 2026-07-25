"""
Pytest fixtures shared across test modules.

Uses mongomock-motor so the auth test suite runs without a real MongoDB
instance — fast, hermetic, and safe to run in CI.
"""
import asyncio

import pytest
import pytest_asyncio
from beanie import init_beanie
from httpx import ASGITransport, AsyncClient
from mongomock_motor import AsyncMongoMockClient

from app.middleware.rate_limit import limiter
from app.models.user import User


@pytest_asyncio.fixture(autouse=True)
async def init_test_db():
    client = AsyncMongoMockClient()
    await init_beanie(database=client["automalx_test"], document_models=[User])
    yield
    await User.get_motor_collection().drop()


@pytest.fixture(autouse=True)
def reset_rate_limiter():
    """The limiter's in-memory storage is a process-wide singleton keyed by
    caller IP. Without resetting it, tests share a rate-limit bucket (every
    test client hits the app from 127.0.0.1), so an early test's calls to
    /auth/register or /auth/login count against a later test's quota and
    cause spurious 429s. Reset before each test for isolation."""
    limiter.reset()
    yield


@pytest_asyncio.fixture
async def client():
    from app.main import app

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac
