"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { SystemProgram } from "@solana/web3.js"
import { TOKEN_PROGRAM_ID } from "@solana/spl-token"

import { useTokenVaultProgram } from "@/hooks/useTokenVaultProgram"
import { TOKEN_MINT } from "@/lib/constants"
import { getVaultPda, getVaultAuthorityPda } from "@/lib/pda"

export function useInitializeVault() {
    const { publicKey } = useWallet()
    const { connection } = useConnection()

    const program = useTokenVaultProgram()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async () => {
            if (!program || !publicKey) {
                throw new Error("Wallet not connected")
            }

            const [vault] = getVaultPda(publicKey, TOKEN_MINT)

            const [vaultAuthority] = getVaultAuthorityPda(publicKey)

            const signature = await program.methods
                .initializeVault()
                .accountsStrict({
                    user: publicKey,
                    vaultAuthority,
                    vault,
                    mint: TOKEN_MINT,
                    tokenProgram: TOKEN_PROGRAM_ID,
                    systemProgram: SystemProgram.programId,
                })
                .rpc()

            return signature
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [
                    "vault-balances",
                    connection.rpcEndpoint,
                    publicKey?.toBase58(),
                    TOKEN_MINT.toBase58(),
                ],
            })

            queryClient.invalidateQueries({
                queryKey: [
                    "sol-balance",
                    connection.rpcEndpoint,
                    publicKey?.toBase58(),
                ],
            })
        },
    })
}
