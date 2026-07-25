"""
Business logic for authentication: registration, login, token issuance.

Routers stay thin (parse request -> call service -> return response);
all rules that matter for security correctness live here where they can
be unit-tested without spinning up HTTP.
"""
import logging
from datetime import datetime, timezone

from fastapi import HTTPException, status

from app.models.user import User
from app.schemas.token import TokenPair
from app.schemas.user import UserCreate
from app.utils.security import (
    create_access_token,
    create_refresh_token,
    hash_password,
    verify_password,
)

logger = logging.getLogger("automalx.auth")


async def register_user(payload: UserCreate) -> User:
    existing = await User.find_one(User.email == payload.email)
    if existing is not None:
        # Deliberately vague message: do not reveal whether the email
        # exists to an unauthenticated caller (enumeration protection).
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this email could not be registered.",
        )

    user = User(
        full_name=payload.full_name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
    )
    await user.insert()
    logger.info("New user registered: %s", user.email)
    return user


async def authenticate_user(email: str, password: str) -> User:
    generic_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Incorrect email or password.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    user = await User.find_one(User.email == email)
    if user is None:
        # Run a dummy hash comparison so failed lookups take roughly the
        # same time as failed password checks (mitigates user-enumeration
        # via timing).
        verify_password(password, "$2b$12$" + "0" * 53)
        raise generic_error

    if not verify_password(password, user.hashed_password):
        raise generic_error

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated.",
        )

    user.last_login_at = datetime.now(timezone.utc)
    await user.save()
    return user


def issue_token_pair(user: User) -> TokenPair:
    user_id = str(user.id)
    return TokenPair(
        access_token=create_access_token(user_id),
        refresh_token=create_refresh_token(user_id),
    )
