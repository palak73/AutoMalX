from fastapi import APIRouter, Depends

from app.dependencies import get_current_user
from app.models.analysis import Analysis
from app.models.user import User

router = APIRouter(
    prefix="/history",
    tags=["History"]
)

@router.get("/")
async def get_history(
    current_user: User = Depends(get_current_user)
):

    analyses = (
        await Analysis.find(
            Analysis.user_id == current_user.id
        )
        .sort("-upload_time")
        .to_list()
    )

    return [

        {
            "id": str(a.id),
            "filename": a.original_filename,
            "status": a.status,
            "risk_level": a.risk_level,
            "threat_score": a.threat_score,
            "upload_time": a.upload_time,
        }

        for a in analyses

    ]