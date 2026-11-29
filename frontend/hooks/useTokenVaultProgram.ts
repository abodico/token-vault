"use client"

import { useMemo } from "react"

import { AnchorProvider, Program } from "@anchor-lang/core"

import { useConnection, useAnchorWallet } from "@solana/wallet-adapter-react"

import idl from "@/idl/token_vault.json"
import type { TokenVault } from "@/idl/token_vault"

export function useTokenVaultProgram() {
    const { connection } = useConnection()
    const wallet = useAnchorWallet()

    const program = useMemo(() => {
        if (!wallet) return null

        const provider = new AnchorProvider(connection, wallet, {
            commitment: "confirmed",
        })

        return new Program<TokenVault>(idl as TokenVault, provider)
    }, [connection, wallet])

    return program
}
