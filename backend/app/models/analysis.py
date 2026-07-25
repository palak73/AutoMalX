from datetime import datetime
from typing import List, Optional

from beanie import Document
from pydantic import Field

from beanie import PydanticObjectId
class Analysis(Document):
    # ----------------------------
    # Upload Information
    # ----------------------------
    filename: str
    original_filename: str
    file_type: str
    file_size: int

    md5: str
    sha1: str
    sha256: str

    upload_time: datetime = Field(default_factory=datetime.utcnow)
    user_id: PydanticObjectId

    # ----------------------------
    # Analysis Status
    # ----------------------------
    status: str = "uploaded"

    analysis_started: Optional[datetime] = None
    analysis_completed: Optional[datetime] = None

    # ----------------------------
    # PE Information
    # ----------------------------
    architecture: Optional[str] = None
    entry_point: Optional[str] = None
    image_base: Optional[str] = None
    compile_time: Optional[str] = None

    number_of_sections: int = 0

    sections: List[dict] = Field(default_factory=list)
    imports: List[dict] = Field(default_factory=list)

    # ----------------------------
    # IOC Results
    # ----------------------------
    ioc_results: dict = Field(default_factory=dict)
    ioc_completed: bool = False

    # ----------------------------
    # YARA Results
    # ----------------------------
    yara_matches: list = Field(default_factory=list)
    yara_completed: bool = False

    # ----------------------------
    # Threat Intelligence
    # ----------------------------
    threat_intelligence: dict = Field(default_factory=dict)
    threat_intel_completed: bool = False
    # ----------------------------
    # Threat Score
    # ----------------------------

    threat_score: int = 0

    risk_level: str = "Low"
    # ----------------------------
    # MITRE ATT&CK
    # ----------------------------

    mitre_attack: list = Field(default_factory=list)
    mitre_completed: bool = False

    class Settings:
        name = "analysis"