"""
Authentication endpoints: register, login, refresh.

Every route here is intentionally unauthenticated (it's how a client
*obtains* auth) and therefore rate-limited to reduce brute-force /
credential-stuffing exposure.
"""
from fastapi import APIRouter, Request, status
from jose import JWTError

from app.config import settings
from app.middleware.rate_limit import limiter
from app.schemas.token import RefreshRequest, TokenPair
from app.schemas.user import UserCreate, UserLogin, UserOut
from app.services import auth_service
from app.utils.security import TokenType, create_access_token, decode_token
from fastapi import HTTPException

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
@limiter.limit(settings.AUTH_RATE_LIMIT)
async def register(request: Request, payload: UserCreate):
    user = await auth_service.register_user(payload)
    return UserOut(
        id=str(user.id),
        full_name=user.full_name,
        email=user.email,
        role=user.role,
        is_active=user.is_active,
    )


@router.post("/login", response_model=TokenPair)
@limiter.limit(settings.AUTH_RATE_LIMIT)
async def login(request: Request, payload: UserLogin):
    user = await auth_service.authenticate_user(payload.email, payload.password)
    return auth_service.issue_token_pair(user)


@router.post("/refresh", response_model=TokenPair)
@limiter.limit(settings.AUTH_RATE_LIMIT)
async def refresh(request: Request, payload: RefreshRequest):
    from app.models.user import User
    from beanie import PydanticObjectId

    invalid = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token."
    )
    try:
        token_data = decode_token(payload.refresh_token)
    except JWTError:
        raise invalid

    if token_data.token_type != TokenType.REFRESH.value:
        raise invalid

    user = await User.get(PydanticObjectId(token_data.user_id))
    if user is None or not user.is_active:
        raise invalid

    return TokenPair(
        access_token=create_access_token(str(user.id)),
        refresh_token=payload.refresh_token,  # rotate only on explicit re-login
    )
