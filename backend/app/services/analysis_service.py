from datetime import datetime
from pathlib import Path
import traceback

from app.analysis.pe_analyzer import PEAnalyzer
from app.ioc.extractor import IOCExtractor
from app.models.analysis import Analysis
from app.yara.scanner import YaraScanner
from app.threatintel.service import ThreatIntelService
from app.scoring.threat_score import ThreatScorer
from app.mitre.service import MitreService
async def analyze_uploaded_file(analysis: Analysis):
    """
    Run static PE analysis and IOC extraction
    on an uploaded file, then update MongoDB.
    """

    try:
        # ---------------------------
        # Update Status
        # ---------------------------
        analysis.status = "analyzing"
        analysis.analysis_started = datetime.utcnow()
        await analysis.save()

        # Uploaded file path
        filepath = Path("storage/uploads") / analysis.filename

        # ---------------------------
        # PE Analysis
        # ---------------------------
        analyzer = PEAnalyzer(str(filepath))
        result = analyzer.analyze()

        analysis.architecture = result["architecture"]
        analysis.entry_point = result["entry_point"]
        analysis.image_base = result["image_base"]
        analysis.compile_time = result["compile_time"]

        analysis.number_of_sections = result["number_of_sections"]
        analysis.sections = result["sections"]
        analysis.imports = result["imports"]

        # ---------------------------
        # IOC Extraction
        # ---------------------------
        ioc = IOCExtractor(str(filepath))
        ioc_result = ioc.extract()

        analysis.ioc_results = ioc_result
        analysis.ioc_completed = True


        # ---------------------------
        # YARA Scan
        # ---------------------------

        scanner = YaraScanner()

        matches = scanner.scan(str(filepath))

        analysis.yara_matches = matches
        analysis.yara_completed = True
        # ---------------------------
        # Finish Analysis
        # ---------------------------
        analysis.status = "completed"
        analysis.analysis_completed = datetime.utcnow()

        await analysis.save()

                # ---------------------------
        # Threat Intelligence
        # ---------------------------

        ti = ThreatIntelService()

        ti_result = ti.analyze_hash(analysis.sha256)

        analysis.threat_intelligence = ti_result
        analysis.threat_intel_completed = True

        # ---------------------------
        # Threat Scoring
        # ---------------------------

        scorer = ThreatScorer()

        score_result = scorer.calculate(
            pe_result=result,
            ioc_result=ioc_result,
            yara_matches=yara_matches,
            threat_intel=ti_result,
        )

        analysis.threat_score = score_result["score"]
        analysis.risk_level = score_result["risk_level"]

         # ---------------------------
        # MITRE ATT&CK Mapping
        # ---------------------------

        mitre = MitreService()

        mitre_result = mitre.analyze(
            analysis.imports
        )

        analysis.mitre_attack = mitre_result
        analysis.mitre_completed = True

    except Exception:
        analysis.status = "failed"
        await analysis.save()

        print("=" * 60)
        print("ANALYSIS FAILED")
        traceback.print_exc()
        print("=" * 60)