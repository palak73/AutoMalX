import pefile
from datetime import datetime

from app.analysis.entropy import calculate_entropy


class PEAnalyzer:

    def __init__(self, filepath: str):
        self.pe = pefile.PE(filepath)

    def architecture(self):

        machine = self.pe.FILE_HEADER.Machine

        if machine == 0x14C:
            return "x86"

        elif machine == 0x8664:
            return "x64"

        return "Unknown"

    def sections(self):

        section_list = []

        for section in self.pe.sections:

            section_list.append({

                "name": section.Name.decode(errors="ignore").strip("\x00"),

                "virtual_address": hex(section.VirtualAddress),

                "virtual_size": section.Misc_VirtualSize,

                "raw_size": section.SizeOfRawData,

                "entropy": calculate_entropy(section.get_data())

            })

        return section_list

    def imports(self):

        imported = []

        if hasattr(self.pe, "DIRECTORY_ENTRY_IMPORT"):

            for entry in self.pe.DIRECTORY_ENTRY_IMPORT:

                funcs = []

                for imp in entry.imports:

                    if imp.name:

                        funcs.append(
                            imp.name.decode(errors="ignore")
                        )

                imported.append({

                    "dll": entry.dll.decode(),

                    "functions": funcs

                })

        return imported

    def analyze(self):

        return {

            "architecture": self.architecture(),

            "entry_point": hex(
                self.pe.OPTIONAL_HEADER.AddressOfEntryPoint
            ),

            "image_base": hex(
                self.pe.OPTIONAL_HEADER.ImageBase
            ),

            "compile_time": str(
                datetime.utcfromtimestamp(
                    self.pe.FILE_HEADER.TimeDateStamp
                )
            ),

            "number_of_sections": len(self.pe.sections),

            "sections": self.sections(),

            "imports": self.imports()

        }