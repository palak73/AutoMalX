from app.threatintel.virustotal import VirusTotalClient


class ThreatIntelService:

    def __init__(self):
        self.vt = VirusTotalClient()

    def analyze_hash(self, sha256: str):

        result = {
            "virustotal": self.vt.lookup_hash(sha256)
        }

        return result