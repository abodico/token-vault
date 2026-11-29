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
        <div className="panel setup-panel">
            {!data.vaultExists && (
                <div className="setup-content">
                    <div>
                        <h3>Set up your vault</h3>
                        <p className="muted">Initialize your vault to start moving tokens.</p>
                    </div>
                    <button
                        onClick={() => mutate()}
                        disabled={isPending}
                        className="action-button"
                    >
                        {isPending ? "Initializing..." : "Initialize Vault"}
                    </button>
                </div>
            )}

            {isError && <p className="feedback-error" role="alert">{error.message}</p>}

            {isSuccess && (
                <div className="feedback-success" role="status">
                    <p>Vault initialized successfully!</p>
                    <p>Signature: {signature}</p>
                </div>
            )}
        </div>
    )
}
