from beanie import PydanticObjectId
from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import FileResponse

from app.dependencies import get_current_user
from app.models.user import User
from app.models.analysis import Analysis
from app.reports.report_service import ReportService

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)

service = ReportService()


@router.get("/{analysis_id}")
async def download_report(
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

    # Allow access only to the owner of the analysis
    if analysis.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Access denied."
        )

    pdf = await service.generate_report(
        analysis
    )

    return FileResponse(
        path=pdf,
        media_type="application/pdf",
        filename=f"{analysis.original_filename}.pdf"
    )