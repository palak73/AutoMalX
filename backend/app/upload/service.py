import os
import uuid
import hashlib
from pathlib import Path

from fastapi import UploadFile

from app.models.analysis import Analysis
from app.config import settings
from app.services.analysis_service import analyze_uploaded_file   
from app.models.user import User



UPLOAD_DIR = Path(settings.UPLOAD_DIR)
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


async def calculate_hashes(file: UploadFile):
    md5 = hashlib.md5()
    sha1 = hashlib.sha1()
    sha256 = hashlib.sha256()

    content = await file.read()

    md5.update(content)
    sha1.update(content)
    sha256.update(content)

    await file.seek(0)

    return (
        md5.hexdigest(),
        sha1.hexdigest(),
        sha256.hexdigest(),
    )


async def save_uploaded_file(file: UploadFile):
    extension = os.path.splitext(file.filename)[1]

    unique_filename = f"{uuid.uuid4().hex}{extension}"

    filepath = UPLOAD_DIR / unique_filename

    with open(filepath, "wb") as f:
        content = await file.read()
        f.write(content)

    await file.seek(0)

    return unique_filename, filepath


async def create_analysis(file: UploadFile, current_user: User):

    md5, sha1, sha256 = await calculate_hashes(file)

    unique_filename, filepath = await save_uploaded_file(file)

    analysis = Analysis(
    filename=unique_filename,
    original_filename=file.filename,
    file_type=filepath.suffix,
    file_size=filepath.stat().st_size,
    md5=md5,
    sha1=sha1,
    sha256=sha256,
    user_id=current_user.id,
)

    await analysis.insert()

    await analyze_uploaded_file(analysis)

    return analysis

