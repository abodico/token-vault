import { DepositForm } from "@/components/DepositForm"
import { InitializeVaultButton } from "@/components/InitializeVaultButton"
import { ProgramInfo } from "@/components/ProgramInfo"
import { TransactionHistory } from "@/components/TransactionHistory"
import { VaultBalances } from "@/components/VaultBalances"
import { WalletButton } from "@/components/WalletButton"
import { WalletInfo } from "@/components/WalletInfo"
import { WithdrawForm } from "@/components/WithdrawForm"

export default function Home() {
    return (
        <>
            <header className="site-header">
                <div className="shell header-inner">
                    <a className="brand" href="/">
                        <span className="brand-mark" aria-hidden="true">◈</span>
                        Token Vault
                    </a>
                    <nav aria-label="Dashboard">
                        <a href="#overview">Overview</a>
                        <a href="#activity">Activity</a>
                    </nav>
                    <div className="wallet-control"><WalletButton /></div>
                </div>
            </header>

            <main className="shell dashboard">
                <section className="hero" aria-labelledby="hero-title">
                    <div className="hero-copy">
                        <span className="network"><span /> Solana</span>
                        <h1 id="hero-title">Your token vault<span>.</span></h1>
                        <p>Manage your vault balance, move tokens between your wallet and vault, and track every transfer.</p>
                    </div>
                    <div className="vault-art" aria-hidden="true">
                        <div className="vault-case">
                            <div className="vault-door"><div className="vault-dial" /></div>
                        </div>
                    </div>
                </section>

                <section id="overview" aria-labelledby="overview-title">
                    <h2 className="section-title" id="overview-title">Overview</h2>
                    <VaultBalances />
                    <InitializeVaultButton />
                    <div className="card-grid transfer-grid">
                        <DepositForm />
                        <WithdrawForm />
                    </div>
                </section>

                <TransactionHistory />

                <footer className="card-grid dashboard-footer" aria-label="Connection details">
                    <WalletInfo />
                    <ProgramInfo />
                </footer>
            </main>
        </>
    )
}
