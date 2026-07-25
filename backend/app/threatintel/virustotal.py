import requests

from app.config import settings


class VirusTotalClient:

    BASE_URL = "https://www.virustotal.com/api/v3"

    def __init__(self):
        self.api_key = settings.VIRUSTOTAL_API_KEY

    def lookup_hash(self, sha256: str):

        if not self.api_key:
            return {
                "enabled": False,
                "message": "VirusTotal API key not configured."
            }

        url = f"{self.BASE_URL}/files/{sha256}"

        headers = {
            "x-apikey": self.api_key
        }

        response = requests.get(
            url,
            headers=headers,
            timeout=30
        )

        if response.status_code == 404:
            return {
                "found": False
            }

        if response.status_code != 200:
            return {
                "error": response.text
            }

        data = response.json()["data"]

        stats = data["attributes"]["last_analysis_stats"]

        return {

            "found": True,

            "malicious": stats["malicious"],

            "suspicious": stats["suspicious"],

            "harmless": stats["harmless"],

            "undetected": stats["undetected"],

            "reputation": data["attributes"].get("reputation", 0),

            "scan_date": data["attributes"].get("last_analysis_date")

        }