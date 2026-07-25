

from app.dashboard.dashboard_service import DashboardService
from app.schemas.dashboard import DashboardStats

from fastapi import APIRouter, Depends
from app.dependencies import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)

service = DashboardService()


@router.get(
    "/stats",
    response_model=DashboardStats,
)
async def get_dashboard_stats(
    current_user: User = Depends(get_current_user),
):
    return await service.get_stats(current_user)


@router.get("/recent")
async def recent(
    current_user: User = Depends(get_current_user),
):
    return await service.get_recent(current_user)


@router.get("/threat-distribution")
async def threat_distribution(
    current_user: User = Depends(get_current_user),
):
    return await service.get_threat_distribution(current_user)


@router.get("/file-types")
async def file_types(
    current_user: User = Depends(get_current_user),
):
    return await service.get_file_types(current_user)