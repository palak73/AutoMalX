import os
import yara

RULES_FOLDER = "yara_rules"


def load_rules():
    """
    Load every .yar file from the yara_rules folder.
    """

    rule_files = {}

    for file in os.listdir(RULES_FOLDER):

        if file.endswith(".yar"):

            rule_name = file.replace(".yar", "")

            rule_files[rule_name] = os.path.join(
                RULES_FOLDER,
                file
            )

    return yara.compile(filepaths=rule_files)