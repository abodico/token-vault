"use client"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js"
import { useQuery } from "@tanstack/react-query"

export function WalletInfo() {
    const { connection } = useConnection()
    const { publicKey, connected } = useWallet()

    const address = publicKey?.toBase58()

    const {
        data: balance,
        isPending,
        isError,
    } = useQuery({
        queryKey: ["sol-balance", connection.rpcEndpoint, address],
        queryFn: async () => {
            if (!publicKey) {
                throw new Error("Wallet not connected")
            }

            return connection.getBalance(publicKey)
        },
        enabled: connected && !!publicKey,
    })

    return (
        <div className="connection-detail">
            <h2>Wallet connection</h2>

            {connected && address ? (
                <>
                    <code>{address}</code>

                    <p>
                        {isPending
                            ? "Loading SOL balance…"
                            : isError
                            ? "Failed to load SOL balance"
                            : `${balance / LAMPORTS_PER_SOL} SOL`}
                    </p>
                </>
            ) : (
                <p>Disconnected</p>
            )}
        </div>
    )
}
