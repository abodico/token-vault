"use client"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js"
import { useEffect, useState } from "react"

export function WalletInfo() {
    const { connection } = useConnection()
    const { publicKey, connected } = useWallet()

    const address = publicKey?.toBase58()

    const [balanceData, setBalanceData] = useState<{
        address: string
        balance: number
    } | null>(null)

    const balance =
        balanceData?.address === address ? balanceData?.balance ?? null : null

    useEffect(() => {
        if (!publicKey) return

        let cancelled = false

        connection
            .getBalance(publicKey)
            .then((lamports) => {
                if (!cancelled) {
                    setBalanceData({
                        address: publicKey.toBase58(),
                        balance: lamports / LAMPORTS_PER_SOL,
                    })
                }
            })
            .catch(console.error)

        return () => {
            cancelled = true
        }
    }, [connection, publicKey])

    if (!connected || !publicKey) {
        return <p>Please connect your wallet.</p>
    }

    return (
        <div className="space-y-2">
            <p>Address: {address}</p>

            <p>SOL Balance: {balance === null ? "Loading..." : balance}</p>
        </div>
    )
}
