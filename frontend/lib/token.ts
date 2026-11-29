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
