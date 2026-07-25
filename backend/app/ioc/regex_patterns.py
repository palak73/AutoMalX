import re

# IPv4 Addresses
IP_REGEX = re.compile(
    r"\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b"
)

# URLs
URL_REGEX = re.compile(
    r"https?://[^\s\"'>]+"
)

# Email Addresses
EMAIL_REGEX = re.compile(
    r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+"
)

# Windows Registry Keys
REGISTRY_REGEX = re.compile(
    r"(?:HKEY_LOCAL_MACHINE|HKEY_CURRENT_USER|HKLM|HKCU)\\[^\s]+",
    re.IGNORECASE,
)

# Windows File Paths
FILEPATH_REGEX = re.compile(
    r"[A-Za-z]:\\(?:[^\\/:*?\"<>|\r\n]+\\)*[^\\/:*?\"<>|\r\n]*"
)

# DLL Names
DLL_REGEX = re.compile(
    r"[A-Za-z0-9_\-]+\.dll",
    re.IGNORECASE,
)

# Suspicious Commands
COMMAND_REGEX = re.compile(
    r"(cmd\.exe|powershell\.exe|rundll32\.exe|regsvr32\.exe|wmic|certutil|bitsadmin)",
    re.IGNORECASE,
)