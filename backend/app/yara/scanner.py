from app.yara.loader import load_rules


class YaraScanner:

    def __init__(self):
        self.rules = load_rules()

    def scan(self, filepath):

        matches = self.rules.match(filepath)

        result = []

        for match in matches:

            result.append({

                "rule": match.rule,
                "tags": match.tags,
                "meta": match.meta

            })

        return result