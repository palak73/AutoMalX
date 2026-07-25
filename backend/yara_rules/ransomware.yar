rule RansomwareBehavior
{
    strings:

        $a = "CryptEncrypt"
        $b = "CryptAcquireContext"
        $c = "DeleteFile"

    condition:

        any of them
}