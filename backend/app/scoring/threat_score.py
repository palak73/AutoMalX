from typing import Dict


class ThreatScorer:
    """
    Calculates an overall malware risk score
    based on static analysis results.
    """

    def calculate(
        self,
        pe_result: Dict,
        ioc_result: Dict,
        yara_matches: list,
        threat_intel: Dict,
    ) -> Dict:

        score = 0

        # -------------------------
        # VirusTotal Score
        # -------------------------
        vt = threat_intel.get("virustotal", {})

        if vt.get("found"):

            malicious = vt.get("malicious", 0)

            if malicious > 15:
                score += 60
            elif malicious > 5:
                score += 40
            elif malicious > 0:
                score += 20

        # -------------------------
        # YARA Score
        # -------------------------
        yara_count = len(yara_matches)

        if yara_count > 5:
            score += 40
        elif yara_count >= 2:
            score += 30
        elif yara_count == 1:
            score += 15

        # -------------------------
        # IOC Score
        # -------------------------
        score += len(ioc_result.get("ips", [])) * 5
        score += len(ioc_result.get("urls", [])) * 5
        score += len(ioc_result.get("emails", [])) * 3
        score += len(ioc_result.get("domains", [])) * 5

        # -------------------------
        # High Entropy Sections
        # -------------------------
        for section in pe_result.get("sections", []):

            if section["entropy"] >= 7:
                score += 10

        # -------------------------
        # Suspicious Imports
        # -------------------------
        suspicious = [
            "VirtualAlloc",
            "WriteProcessMemory",
            "CreateRemoteThread",
            "WinExec",
            "ShellExecuteA",
            "ShellExecuteW",
            "URLDownloadToFileA",
            "URLDownloadToFileW",
            "InternetOpenA",
            "InternetOpenW",
        ]

        for dll in pe_result.get("imports", []):

            for func in dll["functions"]:

                if func in suspicious:
                    score += 5

        # -------------------------
        # Cap score at 100
        # -------------------------
        score = min(score, 100)

        # -------------------------
        # Risk Level
        # -------------------------
        if score >= 80:
            risk = "Critical"

        elif score >= 60:
            risk = "High"

        elif score >= 30:
            risk = "Medium"

        else:
            risk = "Low"

        return {
            "score": score,
            "risk_level": risk,
        }