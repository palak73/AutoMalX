"""
Unit/API tests for Module 1 — Authentication.

Run with: pytest tests/test_auth.py -v
"""
import pytest

VALID_USER = {
    "full_name": "Jane Analyst",
    "email": "jane@example.com",
    "password": "StrongP@ss123",
}


@pytest.mark.asyncio
async def test_register_success(client):
    response = await client.post("/api/v1/auth/register", json=VALID_USER)
    assert response.status_code == 201
    body = response.json()
    assert body["email"] == VALID_USER["email"]
    assert "password" not in body
    assert "hashed_password" not in body


@pytest.mark.asyncio
async def test_register_duplicate_email_rejected(client):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    response = await client.post("/api/v1/auth/register", json=VALID_USER)
    assert response.status_code == 409


@pytest.mark.asyncio
async def test_register_weak_password_rejected(client):
    weak = {**VALID_USER, "email": "weak@example.com", "password": "password"}
    response = await client.post("/api/v1/auth/register", json=weak)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_login_success_returns_tokens(client):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    response = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    assert response.status_code == 200
    body = response.json()
    assert "access_token" in body
    assert "refresh_token" in body
    assert body["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_login_wrong_password_rejected(client):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    response = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": "WrongPassword1!"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_login_nonexistent_user_rejected(client):
    response = await client.post(
        "/api/v1/auth/login",
        json={"email": "ghost@example.com", "password": "WhateverP@ss1"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_profile_requires_auth(client):
    response = await client.get("/api/v1/users/me")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_profile_with_valid_token(client):
    await client.post("/api/v1/auth/register", json=VALID_USER)
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"email": VALID_USER["email"], "password": VALID_USER["password"]},
    )
    token = login_resp.json()["access_token"]

    response = await client.get(
        "/api/v1/users/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert response.json()["email"] == VALID_USER["email"]


@pytest.mark.asyncio
async def test_profile_rejects_garbage_token(client):
    response = await client.get(
        "/api/v1/users/me", headers={"Authorization": "Bearer not-a-real-token"}
    )
    assert response.status_code == 401
