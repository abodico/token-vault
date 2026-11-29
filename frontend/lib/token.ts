import { TOKEN_DECIMALS } from "@/lib/constants"

export function formatTokenAmount(amount: bigint): string {
    const divisor = 10n ** BigInt(TOKEN_DECIMALS)

    const whole = amount / divisor

    const fraction = (amount % divisor)
        .toString()
        .padStart(TOKEN_DECIMALS, "0")
        .replace(/0+$/, "")

    return fraction ? `${whole}.${fraction}` : whole.toString()
}

export function parseTokenAmount(input: string): bigint {
    const value = input.trim()

    if (!/^\d+(\.\d+)?$/.test(value)) {
        throw new Error("Invalid token amount")
    }

    const [whole, fraction = ""] = value.split(".")

    if (fraction.length > TOKEN_DECIMALS) {
        throw new Error("Too many decimal places")
    }

    const divisor = 10n ** BigInt(TOKEN_DECIMALS)

    const amount =
        BigInt(whole) * divisor + BigInt(fraction.padEnd(TOKEN_DECIMALS, "0"))

    if (amount <= 0n) {
        throw new Error("Amount must be greater than zero")
    }

    if (amount > (1n << 64n) - 1n) {
        throw new Error("Amount exceeds u64 limit")
    }

    return amount
}
