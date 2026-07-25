from pathlib import Path

from app.ioc.regex_patterns import (
    IP_REGEX,
    URL_REGEX,
    EMAIL_REGEX,
    REGISTRY_REGEX,
    FILEPATH_REGEX,
    DLL_REGEX,
    COMMAND_REGEX,
)


class IOCExtractor:

    def __init__(self, filepath: str):
        self.filepath = Path(filepath)

        with open(filepath, "rb") as f:
            self.data = f.read()

        self.text = self.data.decode(errors="ignore")

    def extract(self):

        return {

            "ips": list(set(IP_REGEX.findall(self.text))),

            "urls": list(set(URL_REGEX.findall(self.text))),

            "emails": list(set(EMAIL_REGEX.findall(self.text))),

            "registry_keys": list(set(REGISTRY_REGEX.findall(self.text))),

            "file_paths": list(set(FILEPATH_REGEX.findall(self.text))),

            "dlls": list(set(DLL_REGEX.findall(self.text))),

            "commands": list(set(COMMAND_REGEX.findall(self.text)))

        }