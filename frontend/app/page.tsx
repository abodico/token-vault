import { DepositForm } from "@/components/DepositForm"
import { InitializeVaultButton } from "@/components/InitializeVaultButton"
import { ProgramInfo } from "@/components/ProgramInfo"
import { VaultBalances } from "@/components/VaultBalances"
import { WalletButton } from "@/components/WalletButton"
import { WalletInfo } from "@/components/WalletInfo"

export default function Home() {
    return (
        <main className="p-8 space-y-6">
            <h1 className="text-3xl font-bold">Token Vault</h1>

            <WalletButton />

            <WalletInfo />
            <ProgramInfo />
            <VaultBalances />
            <InitializeVaultButton />
            <DepositForm />
        </main>
    )
}
