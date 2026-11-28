import { pool } from "./db.js"

export interface VaultEvent {
    signature: string
    eventIndex: number
    eventType: "deposit" | "withdraw"
    userAddress: string
    mintAddress: string
    vaultAddress: string
    amount: string
}

export async function saveEvent(event: VaultEvent) {
    const result = await pool.query(
        `
        INSERT INTO vault_events (
            signature,
            event_index,
            event_type,
            user_address,
            mint_address,
            vault_address,
            amount
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (signature, event_index)
        DO NOTHING
        `,
        [
            event.signature,
            event.eventIndex,
            event.eventType,
            event.userAddress,
            event.mintAddress,
            event.vaultAddress,
            event.amount,
        ],
    )

    return result.rowCount === 1
}
