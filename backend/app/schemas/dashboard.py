from pydantic import BaseModel


class DashboardStats(BaseModel):
    total_files: int

    completed: int
    failed: int
    pending: int

    high_risk: int
    medium_risk: int
    low_risk: int

    average_score: float