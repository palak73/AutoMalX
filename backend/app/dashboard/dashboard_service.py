from app.models.analysis import Analysis
from app.models.user import User


class DashboardService:

    # ======================================
    # Dashboard Stats
    # ======================================

    async def get_stats(self, current_user: User):

        analyses = await Analysis.find(
            Analysis.user_id == current_user.id
        ).to_list()

        total = len(analyses)

        completed = sum(a.status == "completed" for a in analyses)
        failed = sum(a.status == "failed" for a in analyses)
        pending = sum(
            a.status in ["uploaded", "analyzing"]
            for a in analyses
        )

        high = sum(
            getattr(a, "risk_level", "") == "High"
            for a in analyses
        )

        medium = sum(
            getattr(a, "risk_level", "") == "Medium"
            for a in analyses
        )

        low = sum(
            getattr(a, "risk_level", "") == "Low"
            for a in analyses
        )

        scores = [
            getattr(a, "threat_score", 0)
            for a in analyses
            if getattr(a, "threat_score", None) is not None
        ]

        average = (
            round(sum(scores) / len(scores), 2)
            if scores
            else 0
        )

        return {
            "total_files": total,
            "completed": completed,
            "failed": failed,
            "pending": pending,
            "high_risk": high,
            "medium_risk": medium,
            "low_risk": low,
            "average_score": average,
        }

    # ======================================
    # Recent Analyses
    # ======================================

    async def get_recent(self, current_user: User):

        analyses = (
            await Analysis.find(
                Analysis.user_id == current_user.id
            )
            .sort("-upload_time")
            .limit(10)
            .to_list()
        )

        return [
            {
                "id": str(a.id),
                "filename": a.original_filename,
                "status": a.status,
                "risk_level": getattr(a, "risk_level", "Unknown"),
                "threat_score": getattr(a, "threat_score", 0),
                "upload_time": a.upload_time,
            }
            for a in analyses
        ]

    # ======================================
    # Threat Distribution
    # ======================================

    async def get_threat_distribution(self, current_user: User):

        analyses = await Analysis.find(
            Analysis.user_id == current_user.id
        ).to_list()

        high = sum(
            getattr(a, "risk_level", "") == "High"
            for a in analyses
        )

        medium = sum(
            getattr(a, "risk_level", "") == "Medium"
            for a in analyses
        )

        low = sum(
            getattr(a, "risk_level", "") == "Low"
            for a in analyses
        )

        return [
            {
                "name": "High",
                "value": high,
            },
            {
                "name": "Medium",
                "value": medium,
            },
            {
                "name": "Low",
                "value": low,
            },
        ]

    # ======================================
    # File Types
    # ======================================

    async def get_file_types(self, current_user: User):

        analyses = await Analysis.find(
            Analysis.user_id == current_user.id
        ).to_list()

        counts = {}

        for a in analyses:

            ext = getattr(a, "file_type", None)

            if not ext:
                ext = "Unknown"

            counts[ext] = counts.get(ext, 0) + 1

        return [
            {
                "name": key,
                "value": value,
            }
            for key, value in counts.items()
        ]