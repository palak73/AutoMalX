"""
User profile endpoints — the first protected routes in the app, and the
pattern every future module's routes will follow: depend on
`get_current_user` to require a valid access token.
"""
from fastapi import APIRouter, Depends

from app.dependencies import get_current_user
from app.models.user import User
from app.schemas.user import UserOut, UserUpdate

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserOut)
async def read_profile(current_user: User = Depends(get_current_user)):
    return UserOut(
        id=str(current_user.id),
        full_name=current_user.full_name,
        email=current_user.email,
        role=current_user.role,
        is_active=current_user.is_active,
    )


@router.patch("/me", response_model=UserOut)
async def update_profile(
    payload: UserUpdate, current_user: User = Depends(get_current_user)
):
    if payload.full_name is not None:
        current_user.full_name = payload.full_name
        await current_user.save()

    return UserOut(
        id=str(current_user.id),
        full_name=current_user.full_name,
        email=current_user.email,
        role=current_user.role,
        is_active=current_user.is_active,
    )
