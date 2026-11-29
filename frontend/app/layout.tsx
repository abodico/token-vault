import type { Metadata } from "next"
import "./globals.css"
import { SolanaProvider } from "@/components/providers/SolanaProvider"
import { QueryProvider } from "@/components/providers/QueryProvider"

export const metadata: Metadata = {
    title: "Token Vault",
    description: "Manage your Solana token balances, deposits, and withdrawals.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col">
                <QueryProvider>
                    <SolanaProvider>{children}</SolanaProvider>
                </QueryProvider>
            </body>
        </html>
    )
}
