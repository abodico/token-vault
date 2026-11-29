"use client"

import { useState } from "react"

import { useWithdraw } from "@/hooks/useWithdraw"
import { useVaultBalances } from "@/hooks/useVaultBalances"

import { formatTokenAmount, parseTokenAmount } from "@/lib/token"

export function WithdrawForm() {
    const [amount, setAmount] = useState("")

    const { data: balances } = useVaultBalances()

    const {
        mutate,
        isPending,
        isError,
        error,
        isSuccess,
        data: signature,
    } = useWithdraw()

    if (!balances?.vaultExists) {
        return null
    }

    let isValidAmount = false

    try {
        const parsedAmount = parseTokenAmount(amount)

        isValidAmount = parsedAmount <= balances.vaultBalance
    } catch {
        isValidAmount = false
    }

    return (
        <div className="panel transfer-panel">
            <h3><span aria-hidden="true" className="tile-icon">↑</span> Withdraw tokens</h3>

            <p className="muted">
                Available: {formatTokenAmount(balances.vaultBalance)}
                {" Tokens"}
            </p>

            <label className="amount-label" htmlFor="withdraw-amount">Amount</label>
            <div className="amount-field">
                <input
                    id="withdraw-amount"
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    disabled={isPending}
                />

                <button
                    onClick={() =>
                        setAmount(formatTokenAmount(balances.vaultBalance))
                    }
                    disabled={isPending}
                    className="max-button"
                >
                    Max
                </button>
            </div>

            <button
                onClick={() =>
                    mutate(amount, {
                        onSuccess: () => setAmount(""),
                    })
                }
                disabled={isPending || !isValidAmount}
                className="action-button secondary"
            >
                {isPending ? "Withdrawing..." : "Withdraw"}
            </button>

            {isError && <p className="feedback-error" role="alert">{error.message}</p>}

            {isSuccess && (
                <div className="feedback-success" role="status">
                    <p>Withdrawal successful!</p>
                    <p>Signature: {signature}</p>
                </div>
            )}
        </div>
    )
}
