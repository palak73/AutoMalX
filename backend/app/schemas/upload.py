from pydantic import BaseModel
from datetime import datetime


class UploadResponse(BaseModel):
    analysis_id: str
    filename: str
    original_filename: str
    file_size: int
    file_type: str

    md5: str
    sha1: str
    sha256: str

    upload_time: datetime
    status: str

    class Config:
        from_attributes = True