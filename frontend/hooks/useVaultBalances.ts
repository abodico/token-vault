"use client"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"

import { getAssociatedTokenAddressSync, getAccount } from "@solana/spl-token"

import { useQuery } from "@tanstack/react-query"

import { TOKEN_MINT } from "@/lib/constants"
import { getVaultPda } from "@/lib/pda"

export function useVaultBalances() {
    const { connection } = useConnection()
    const { publicKey } = useWallet()

    return useQuery({
        queryKey: [
            "vault-balances",
            connection.rpcEndpoint,
            publicKey?.toBase58(),
            TOKEN_MINT.toBase58(),
        ],

        enabled: !!publicKey,

        queryFn: async () => {
            if (!publicKey) {
                throw new Error("Wallet not connected")
            }

            const userAta = getAssociatedTokenAddressSync(TOKEN_MINT, publicKey)

            const [vault] = getVaultPda(publicKey, TOKEN_MINT)

            const [userInfo, vaultInfo] = await Promise.all([
                connection.getAccountInfo(userAta),
                connection.getAccountInfo(vault),
            ])

            const [userAccount, vaultAccount] = await Promise.all([
                userInfo ? getAccount(connection, userAta) : null,

                vaultInfo ? getAccount(connection, vault) : null,
            ])

            return {
                userAta: userAta.toBase58(),
                vault: vault.toBase58(),

                userBalance: userAccount?.amount ?? 0n,
                vaultBalance: vaultAccount?.amount ?? 0n,

                userAtaExists: userAccount !== null,
                vaultExists: vaultAccount !== null,
            }
        },
    })
}
