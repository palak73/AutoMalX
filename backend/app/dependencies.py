
from beanie import PydanticObjectId
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError

from app.models.user import User, UserRole
from app.utils.security import TokenType, decode_token

# tokenUrl is documentation-only (points Swagger's "Authorize" button at
# the login endpoint); the actual token is passed as a Bearer header.
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


# async def get_current_user(token: str = Depends(oauth2_scheme)) -> User:
#     credentials_exception = HTTPException(
#         status_code=status.HTTP_401_UNAUTHORIZED,
#         detail="Could not validate credentials.",
#         headers={"WWW-Authenticate": "Bearer"},
#     )

#     try:
#         token_data = decode_token(token)
#     except JWTError:
#         raise credentials_exception

#     if token_data.token_type != TokenType.ACCESS.value:
#         raise credentials_exception

#     try:
#         user_id = PydanticObjectId(token_data.user_id)
#     except Exception:
#         raise credentials_exception

#     user = await User.get(user_id)
#     if user is None or not user.is_active:
#         raise credentials_exception

#     return user


# async def get_current_admin(user: User = Depends(get_current_user)) -> User:
#     """Guard for future admin-only endpoints (e.g. YARA rule management)."""
#     if user.role != UserRole.ADMIN:
#         raise HTTPException(
#             status_code=status.HTTP_403_FORBIDDEN,
#             detail="Administrator privileges required.",
#         )
#     return user


async def get_current_user(token: str = Depends(oauth2_scheme)):

    print("\n============================")
    print("TOKEN RECEIVED:")
    print(token)

    try:
        token_data = decode_token(token)
        print("TOKEN DECODED")
        print("USER ID:", token_data.user_id)
        print("TYPE:", token_data.token_type)

    except Exception as e:
        print("JWT FAILED:", repr(e))
        raise HTTPException(
            status_code=401,
            detail="JWT decode failed",
        )

    try:
        oid = PydanticObjectId(token_data.user_id)
        print("OBJECT ID:", oid)
    except Exception as e:
        print("OBJECT ID FAILED:", e)
        raise

    user = await User.get(oid)

    print("USER FOUND:")
    print(user)

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="User not found",
        )

    return user
