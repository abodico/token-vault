"use client"

import { useMemo, type ReactNode } from "react"

import {
    ConnectionProvider,
    WalletProvider,
} from "@solana/wallet-adapter-react"

import { WalletModalProvider } from "@solana/wallet-adapter-react-ui"

import "@solana/wallet-adapter-react-ui/styles.css"

export function SolanaProvider({ children }: { children: ReactNode }) {
    const endpoint =
        process.env.NEXT_PUBLIC_SOLANA_RPC_URL ?? "http://127.0.0.1:8899"

    const wallets = useMemo(() => [], [])

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>{children}</WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    )
}
