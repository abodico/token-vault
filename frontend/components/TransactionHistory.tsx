"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useVaultEvents } from "@/hooks/useVaultEvents"
import { formatTokenAmount } from "@/lib/token"

export function TransactionHistory() {
    const { connected } = useWallet()

    const { data: events, isPending, isError, error } = useVaultEvents()

    if (!connected) return null

    if (isPending) {
        return <p>Loading transactions...</p>
    }

    if (isError) {
        return <p>{error.message}</p>
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Transaction History</h2>

            {events.length === 0 && <p>No transactions yet.</p>}

            {events.map((event) => (
                <div key={event.id} className="rounded border p-4 space-y-2">
                    <div className="flex justify-between">
                        <span className="capitalize">{event.event_type}</span>

                        <span
                            className={
                                event.event_type === "deposit"
                                    ? "text-green-500"
                                    : "text-red-500"
                            }
                        >
                            {event.event_type === "deposit" ? "+" : "-"}

                            {formatTokenAmount(BigInt(event.amount))}

                            {" Tokens"}
                        </span>
                    </div>

                    <p>{new Date(event.created_at).toLocaleString()}</p>

                    <p className="break-all text-sm">
                        Signature: {event.signature}
                    </p>
                </div>
            ))}
        </div>
    )
}
