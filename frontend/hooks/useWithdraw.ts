"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { useConnection, useWallet } from "@solana/wallet-adapter-react"

import {
    getAssociatedTokenAddressSync,
    TOKEN_PROGRAM_ID,
} from "@solana/spl-token"

import { BN } from "@anchor-lang/core"

import { useTokenVaultProgram } from "@/hooks/useTokenVaultProgram"
import { TOKEN_MINT } from "@/lib/constants"

import { getVaultPda, getVaultAuthorityPda } from "@/lib/pda"

import { parseTokenAmount } from "@/lib/token"

export function useWithdraw() {
    const { publicKey } = useWallet()
    const { connection } = useConnection()

    const program = useTokenVaultProgram()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (input: string) => {
            if (!program || !publicKey) {
                throw new Error("Wallet not connected")
            }

            const amount = parseTokenAmount(input)

            const userTokenAccount = getAssociatedTokenAddressSync(
                TOKEN_MINT,
                publicKey,
            )

            const [vault] = getVaultPda(publicKey, TOKEN_MINT)

            const [vaultAuthority] = getVaultAuthorityPda(publicKey)

            const signature = await program.methods
                .withdraw(new BN(amount.toString()))
                .accountsStrict({
                    user: publicKey,
                    userTokenAccount,
                    vault,
                    vaultAuthority,
                    mint: TOKEN_MINT,
                    tokenProgram: TOKEN_PROGRAM_ID,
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

            await queryClient.invalidateQueries({
                queryKey: [
                    "vault-events",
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
