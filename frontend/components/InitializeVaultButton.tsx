"use client"

import { useInitializeVault } from "@/hooks/useInitializeVault"
import { useVaultBalances } from "@/hooks/useVaultBalances"

export function InitializeVaultButton() {
    const { data } = useVaultBalances()

    const {
        mutate,
        isPending,
        isError,
        error,
        isSuccess,
        data: signature,
    } = useInitializeVault()

    if (!data) return null

    if (data.vaultExists && !isSuccess) {
        return null
    }

    return (
        <div className="space-y-3">
            {!data.vaultExists && (
                <button
                    onClick={() => mutate()}
                    disabled={isPending}
                    className="rounded bg-blue-600 px-4 py-2 disabled:opacity-50"
                >
                    {isPending ? "Initializing..." : "Initialize Vault"}
                </button>
            )}

            {isError && <p className="text-red-500">{error.message}</p>}

            {isSuccess && (
                <div className="text-green-500">
                    <p>Vault initialized successfully!</p>
                    <p>Signature: {signature}</p>
                </div>
            )}
        </div>
    )
}
