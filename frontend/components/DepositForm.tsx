"use client"

import { useState } from "react"

import { useDeposit } from "@/hooks/useDeposit"
import { useVaultBalances } from "@/hooks/useVaultBalances"

import { formatTokenAmount, parseTokenAmount } from "@/lib/token"

export function DepositForm() {
    const [amount, setAmount] = useState("")

    const { data: balances } = useVaultBalances()

    const {
        mutate,
        isPending,
        isError,
        error,
        isSuccess,
        data: signature,
    } = useDeposit()

    if (!balances?.vaultExists) {
        return null
    }

    let isValidAmount = false

    try {
        const parsedAmount = parseTokenAmount(amount)

        isValidAmount = parsedAmount <= balances.userBalance
    } catch {
        isValidAmount = false
    }

    return (
        <div className="space-y-3">
            <h2 className="text-xl font-bold">Deposit Tokens</h2>

            <p>
                Available: {formatTokenAmount(balances.userBalance)}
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
                        setAmount(formatTokenAmount(balances.userBalance))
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
                className="rounded bg-blue-600 px-4 py-2 disabled:opacity-50"
            >
                {isPending ? "Depositing..." : "Deposit"}
            </button>

            {isError && <p className="text-red-500">{error.message}</p>}

            {isSuccess && (
                <div className="text-green-500">
                    <p>Deposit successful!</p>
                    <p>Signature: {signature}</p>
                </div>
            )}
        </div>
    )
}
