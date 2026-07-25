from fastapi import APIRouter, UploadFile, File, Depends

from app.dependencies import get_current_user
from app.models.user import User
from app.upload.validator import validate_upload
from app.upload.service import create_analysis
from app.schemas.upload import UploadResponse

router = APIRouter(
    prefix="/upload",
    tags=["Upload"],
)


@router.post("/file", response_model=UploadResponse)
async def upload_file(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
):

    await validate_upload(file)

    analysis = await create_analysis(file, current_user)

    return UploadResponse(
        analysis_id=str(analysis.id),
        filename=analysis.filename,
        original_filename=analysis.original_filename,
        file_size=analysis.file_size,
        file_type=analysis.file_type,
        md5=analysis.md5,
        sha1=analysis.sha1,
        sha256=analysis.sha256,
        upload_time=analysis.upload_time,
        status=analysis.status,
    )