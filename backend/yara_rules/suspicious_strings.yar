rule SuspiciousStrings
{
    meta:
        author = "Palak"
        description = "Detect suspicious Windows APIs"

    strings:

        $a = "CreateRemoteThread"
        $b = "VirtualAlloc"
        $c = "WriteProcessMemory"
        $d = "LoadLibraryA"

    condition:

        any of them
}