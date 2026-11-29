import { PublicKey } from "@solana/web3.js"

export const TOKEN_MINT = new PublicKey(
    process.env.NEXT_PUBLIC_TOKEN_MINT_ADDRESS!,
)

export const TOKEN_DECIMALS = 9
