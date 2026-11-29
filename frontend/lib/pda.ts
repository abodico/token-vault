import { PublicKey } from "@solana/web3.js"
import idl from "@/idl/token_vault.json"

export const PROGRAM_ID = new PublicKey(idl.address)

export function getVaultPda(user: PublicKey, mint: PublicKey) {
    return PublicKey.findProgramAddressSync(
        [Buffer.from("vault"), user.toBuffer(), mint.toBuffer()],
        PROGRAM_ID,
    )
}

export function getVaultAuthorityPda(user: PublicKey) {
    return PublicKey.findProgramAddressSync(
        [Buffer.from("vault-authority"), user.toBuffer()],
        PROGRAM_ID,
    )
}
