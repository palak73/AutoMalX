from app.mitre.techniques import MITRE_TECHNIQUES


class MitreMapper:

    def map_imports(self, imports):

        findings = []

        added = set()

        for dll in imports:

            for func in dll["functions"]:

                if func in MITRE_TECHNIQUES:

                    tech = MITRE_TECHNIQUES[func]

                    if tech["id"] not in added:

                        findings.append(tech)

                        added.add(tech["id"])

        return findings