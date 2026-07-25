from app.mitre.mapping import MitreMapper


class MitreService:

    def __init__(self):
        self.mapper = MitreMapper()

    def analyze(self, imports):
        """
        Generate MITRE ATT&CK techniques
        from imported Windows APIs.
        """
        return self.mapper.map_imports(imports)