MITRE_TECHNIQUES = {
    "VirtualAlloc": {
        "id": "T1620",
        "name": "Reflective Code Loading",
        "tactic": "Defense Evasion",
    },

    "WriteProcessMemory": {
        "id": "T1055",
        "name": "Process Injection",
        "tactic": "Execution",
    },

    "CreateRemoteThread": {
        "id": "T1055",
        "name": "Process Injection",
        "tactic": "Execution",
    },

    "WinExec": {
        "id": "T1204",
        "name": "User Execution",
        "tactic": "Execution",
    },

    "ShellExecuteA": {
        "id": "T1204",
        "name": "User Execution",
        "tactic": "Execution",
    },

    "ShellExecuteW": {
        "id": "T1204",
        "name": "User Execution",
        "tactic": "Execution",
    },

    "URLDownloadToFileA": {
        "id": "T1105",
        "name": "Ingress Tool Transfer",
        "tactic": "Command and Control",
    },

    "URLDownloadToFileW": {
        "id": "T1105",
        "name": "Ingress Tool Transfer",
        "tactic": "Command and Control",
    },

    "InternetOpenA": {
        "id": "T1071",
        "name": "Application Layer Protocol",
        "tactic": "Command and Control",
    },

    "InternetOpenW": {
        "id": "T1071",
        "name": "Application Layer Protocol",
        "tactic": "Command and Control",
    },

    "RegSetValueExA": {
        "id": "T1547",
        "name": "Boot or Logon Autostart Execution",
        "tactic": "Persistence",
    },

    "RegSetValueExW": {
        "id": "T1547",
        "name": "Boot or Logon Autostart Execution",
        "tactic": "Persistence",
    },
}