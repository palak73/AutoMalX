"""
User document model (MongoDB, via Beanie).

This is the persistence layer only — it holds no business logic (no
password verification, no token generation). Those live in
`services/auth_service.py` so the model stays a thin, testable schema.
"""
from datetime import datetime, timezone
from enum import Enum

import pymongo
from beanie import Document, Indexed
from pydantic import EmailStr, Field


class UserRole(str, Enum):
    ANALYST = "analyst"
    ADMIN = "admin"


class User(Document):
    full_name: str
    email: Indexed(EmailStr, unique=True)
    hashed_password: str
    role: UserRole = UserRole.ANALYST
    is_active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    last_login_at: datetime | None = None

    class Settings:
        name = "users"
        indexes = [
            [("email", pymongo.ASCENDING)],
        ]

    class Config:
        # Never accidentally serialize hashed_password out through a
        # generic .dict() call in a future module — routers/schemas
        # control the actual response shape via UserOut.
        json_schema_extra = {
            "example": {
                "full_name": "Jane Analyst",
                "email": "jane@example.com",
                "role": "analyst",
            }
        }
