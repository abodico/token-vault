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
        <div className="space-y-3">
            <h2 className="text-xl font-bold">Withdraw Tokens</h2>

            <p>
                Available: {formatTokenAmount(balances.vaultBalance)}
                {" Tokens"}
            </p>

            <div className="flex gap-2">
                <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    disabled={isPending}
                    className="rounded border px-3 py-2"
                />

                <button
                    onClick={() =>
                        setAmount(formatTokenAmount(balances.vaultBalance))
                    }
                    disabled={isPending}
                    className="rounded border px-3 py-2"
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
                className="rounded bg-green-600 px-4 py-2 disabled:opacity-50"
            >
                {isPending ? "Withdrawing..." : "Withdraw"}
            </button>

            {isError && <p className="text-red-500">{error.message}</p>}

            {isSuccess && (
                <div className="text-green-500">
                    <p>Withdrawal successful!</p>
                    <p>Signature: {signature}</p>
                </div>
            )}
        </div>
    )
}
