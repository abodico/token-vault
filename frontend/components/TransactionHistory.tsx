"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useVaultEvents } from "@/hooks/useVaultEvents"
import { formatTokenAmount } from "@/lib/token"

export function TransactionHistory() {
    const { connected } = useWallet()
    const { data: events, isPending, isError, error } = useVaultEvents()

    return (
        <section id="activity" aria-labelledby="activity-title">
            <h2 className="section-title" id="activity-title">Transaction history</h2>
            <div className="panel activity-panel">
                {connected && events?.length ? (
                    <ul className="event-list">
                        {events.map((event) => (
                            <li className="event-row" key={event.id}>
                                <span className="tile-icon" aria-hidden="true">
                                    {event.event_type === "deposit" ? "↓" : "↑"}
                                </span>
                                <div className="event-info">
                                    <strong>{event.event_type}</strong>
                                    <time dateTime={event.created_at}>{new Date(event.created_at).toLocaleString()}</time>
                                    <code>{event.signature}</code>
                                </div>
                                <span className="event-amount" data-kind={event.event_type}>
                                    {event.event_type === "deposit" ? "+" : "−"}
                                    {formatTokenAmount(BigInt(event.amount))} Tokens
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="activity-empty" role="status">
                        <span className="tile-icon" aria-hidden="true">↔</span>
                        <p className={connected && isError ? "feedback-error" : undefined}>
                            {!connected ? "Connect your wallet to see transaction history."
                                : isPending ? "Loading transactions…"
                                : isError ? error.message
                                : "No transactions yet."}
                        </p>
                    </div>
                )}
            </div>
        </section>
    )
}
