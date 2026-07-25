from pathlib import Path

from app.models.analysis import Analysis
from app.reports.pdf_generator import PDFGenerator


class ReportService:

    def __init__(self):
        self.generator = PDFGenerator()

    async def generate_report(self, analysis: Analysis):

        output_dir = Path("storage/reports")
        output_dir.mkdir(parents=True, exist_ok=True)

        pdf_path = output_dir / f"{analysis.id}.pdf"

        self.generator.generate(
            analysis,
            str(pdf_path)
        )

        return pdf_path