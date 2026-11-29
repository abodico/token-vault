"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useVaultBalances } from "@/hooks/useVaultBalances"
import { formatTokenAmount } from "@/lib/token"

export function VaultBalances() {
    const { connected } = useWallet()
    const { data, isPending, isError, error } = useVaultBalances()

    return (
        <>
            <div className="card-grid">
                <article className="panel balance-card">
                    <span className="tile-icon" aria-hidden="true">▤</span>
                    <h3>Wallet balance</h3>
                    <p className="balance-value">
                        {data ? formatTokenAmount(data.userBalance) : "—"}
                        <span> Tokens</span>
                    </p>
                    {data && <p className="account-address">ATA <code>{data.userAta}</code></p>}
                </article>
                <article className="panel balance-card">
                    <div className="balance-heading">
                        <span className="tile-icon" aria-hidden="true">◈</span>
                        {data && (
                            <span className={data.vaultExists ? "status ready" : "status"}>
                                {data.vaultExists ? "Initialized" : "Not initialized"}
                            </span>
                        )}
                    </div>
                    <h3>Vault balance</h3>
                    <p className="balance-value">
                        {data ? formatTokenAmount(data.vaultBalance) : "—"}
                        <span> Tokens</span>
                    </p>
                    {data && <p className="account-address">Vault <code>{data.vault}</code></p>}
                </article>
            </div>
            {!connected && <p className="balance-message">Connect your wallet to view balances and manage your vault.</p>}
            {connected && isPending && <p className="balance-message" role="status">Loading balances…</p>}
            {connected && isError && <p className="balance-message feedback-error" role="alert">{error.message}</p>}
        </>
    )
}
