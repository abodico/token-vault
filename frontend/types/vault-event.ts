export interface VaultEvent {
    id: string
    signature: string
    event_index: number
    event_type: "deposit" | "withdraw"
    user_address: string
    mint_address: string
    vault_address: string
    amount: string
    created_at: string
}
