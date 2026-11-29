"use client"

import { useTokenVaultProgram } from "@/hooks/useTokenVaultProgram"

export function ProgramInfo() {
    const program = useTokenVaultProgram()

    return (
        <div className="connection-detail">
            <h2>Vault program</h2>
            {program ? <code>{program.programId.toBase58()}</code> : <p>Program unavailable</p>}
        </div>
    )
}
