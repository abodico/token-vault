"use client"

import { useWallet } from "@solana/wallet-adapter-react"
import { useQuery } from "@tanstack/react-query"

import type { VaultEvent } from "@/types/vault-event"
import { TOKEN_MINT } from "@/lib/constants"

const API_URL = process.env.NEXT_PUBLIC_INDEXER_API_URL

export function useVaultEvents() {
    const { publicKey } = useWallet()

    const address = publicKey?.toBase58()

    return useQuery({
        queryKey: ["vault-events", address, TOKEN_MINT.toBase58()],

        enabled: !!address,

        queryFn: async ({ signal }) => {
            if (!address) {
                throw new Error("Wallet not connected")
            }

            const response = await fetch(`${API_URL}/events/${address}`, {
                signal,
            })

            if (!response.ok) {
                throw new Error("Failed to fetch events")
            }

            const events: VaultEvent[] = await response.json()

            return events.filter(
                (event) => event.mint_address === TOKEN_MINT.toBase58(),
            )
        },

        refetchInterval: 5000,
    })
}
