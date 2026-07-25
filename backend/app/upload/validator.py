from fastapi import UploadFile, HTTPException
from app.config import settings

ALLOWED_EXTENSIONS = {
    ".exe",
    ".dll",
    ".sys",
    ".pdf",
    ".zip",
    ".7z",
    ".bin",
}


async def validate_upload(file: UploadFile):
    filename = file.filename.lower()

    if not any(filename.endswith(ext) for ext in ALLOWED_EXTENSIONS):
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type."
        )

    content = await file.read()

    if len(content) == 0:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    max_size = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024

    if len(content) > max_size:
        raise HTTPException(
            status_code=400,
            detail=f"Maximum upload size is {settings.MAX_UPLOAD_SIZE_MB} MB."
        )

    await file.seek(0)