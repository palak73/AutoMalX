from pydantic import BaseModel
from typing import List, Optional


class SectionInfo(BaseModel):
    name: str
    virtual_address: str
    virtual_size: int
    raw_size: int
    entropy: float


class ImportFunction(BaseModel):
    dll: str
    functions: List[str]


class PEAnalysisResponse(BaseModel):
    filename: str
    file_type: str
    architecture: str
    entry_point: str
    image_base: str
    compile_time: str
    number_of_sections: int
    sections: List[SectionInfo]
    imports: List[ImportFunction]