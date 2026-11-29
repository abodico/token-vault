"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useVaultBalances } from "@/hooks/useVaultBalances"
import { formatTokenAmount } from "@/lib/token"

export function VaultBalances() {
    const { connected } = useWallet()

    const { data, isPending, isError, error } = useVaultBalances()

    if (!connected) {
        return <p>Connect your wallet first.</p>
    }

    if (isPending) {
        return <p>Loading balances...</p>
    }

    if (isError) {
        return <p>{error.message}</p>
    }

    return (
        <div className="space-y-4">
            <div>
                <h2>Wallet Token Balance</h2>

                <p>
                    {formatTokenAmount(data.userBalance)}
                    {" Tokens"}
                </p>

                <p>ATA: {data.userAta}</p>
            </div>

            <div>
                <h2>Vault Token Balance</h2>

                <p>
                    {formatTokenAmount(data.vaultBalance)}
                    {" Tokens"}
                </p>

                <p>Vault: {data.vault}</p>

                <p>
                    Status:{" "}
                    {data.vaultExists ? "Initialized" : "Not initialized"}
                </p>
            </div>
        </div>
    )
}
