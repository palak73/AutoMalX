rule WindowsAPI
{
    strings:

        $a = "kernel32.dll"
        $b = "user32.dll"
        $c = "advapi32.dll"

    condition:

        any of them
}