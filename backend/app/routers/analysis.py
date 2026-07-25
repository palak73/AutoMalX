from beanie import PydanticObjectId
from fastapi import APIRouter, Depends, HTTPException

from app.dependencies import get_current_user
from app.models.analysis import Analysis
from app.models.user import User

router = APIRouter(
    prefix="/analysis",
    tags=["Analysis"],
)


@router.get("/{analysis_id}")
async def get_analysis(
    analysis_id: str,
    current_user: User = Depends(get_current_user),
):

    analysis = await Analysis.get(
        PydanticObjectId(analysis_id)
    )

    if analysis is None:
        raise HTTPException(
            status_code=404,
            detail="Analysis not found."
        )

    if analysis.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Access denied."
        )

    return analysis