from pathlib import Path
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer


class PDFGenerator:

    def generate(self, analysis, output_path):

        Path(output_path).parent.mkdir(parents=True, exist_ok=True)

        doc = SimpleDocTemplate(output_path)

        styles = getSampleStyleSheet()

        elements = []

        # --------------------------------
        # Title
        # --------------------------------

        elements.append(
            Paragraph("<b>AutoMalX Malware Analysis Report</b>", styles["Title"])
        )

        elements.append(Spacer(1, 20))

        # --------------------------------
        # File Information
        # --------------------------------

        elements.append(
            Paragraph("<b>File Information</b>", styles["Heading2"])
        )

        elements.append(
            Paragraph(f"Filename : {analysis.original_filename}", styles["BodyText"])
        )

        elements.append(
            Paragraph(f"Size : {analysis.file_size} bytes", styles["BodyText"])
        )

        elements.append(
            Paragraph(f"SHA256 : {analysis.sha256}", styles["BodyText"])
        )

        elements.append(Spacer(1, 15))

        # --------------------------------
        # PE Analysis
        # --------------------------------

        elements.append(
            Paragraph("<b>PE Analysis</b>", styles["Heading2"])
        )

        elements.append(
            Paragraph(f"Architecture : {analysis.architecture}", styles["BodyText"])
        )

        elements.append(
            Paragraph(f"Entry Point : {analysis.entry_point}", styles["BodyText"])
        )

        elements.append(
            Paragraph(f"Compile Time : {analysis.compile_time}", styles["BodyText"])
        )

        elements.append(Spacer(1, 15))

        # --------------------------------
        # Threat Score
        # --------------------------------

        elements.append(
            Paragraph("<b>Threat Score</b>", styles["Heading2"])
        )

        elements.append(
            Paragraph(
                f"Threat Score : {analysis.threat_score}/100",
                styles["BodyText"]
            )
        )

        elements.append(
            Paragraph(
                f"Risk Level : {analysis.risk_level}",
                styles["BodyText"]
            )
        )

        elements.append(Spacer(1, 15))

        # --------------------------------
        # IOC Summary
        # --------------------------------

        elements.append(
            Paragraph("<b>IOC Summary</b>", styles["Heading2"])
        )

        for key, value in analysis.ioc_results.items():

            elements.append(
                Paragraph(
                    f"{key} : {len(value)}",
                    styles["BodyText"]
                )
            )

        elements.append(Spacer(1, 15))

        # --------------------------------
        # YARA
        # --------------------------------

        elements.append(
            Paragraph("<b>YARA Matches</b>", styles["Heading2"])
        )

        if analysis.yara_matches:

            for rule in analysis.yara_matches:

                elements.append(
                    Paragraph(str(rule), styles["BodyText"])
                )

        else:

            elements.append(
                Paragraph("No YARA matches.", styles["BodyText"])
            )

        elements.append(Spacer(1, 15))

        # --------------------------------
        # MITRE ATTACK
        # --------------------------------

        elements.append(
            Paragraph("<b>MITRE ATT&CK</b>", styles["Heading2"])
        )

        for item in analysis.mitre_attack:

            elements.append(
                Paragraph(
                    f"{item['id']} - {item['name']} ({item['tactic']})",
                    styles["BodyText"]
                )
            )

        elements.append(Spacer(1, 20))

        # --------------------------------
        # Verdict
        # --------------------------------

        elements.append(
            Paragraph("<b>Final Verdict</b>", styles["Heading2"])
        )

        elements.append(
            Paragraph(
                f"This sample has been classified as <b>{analysis.risk_level}</b> risk.",
                styles["BodyText"]
            )
        )

        doc.build(elements)