"use client"

import { useTokenVaultProgram } from "@/hooks/useTokenVaultProgram"

export function ProgramInfo() {
    const program = useTokenVaultProgram()

    if (!program) {
        return <p>Program not initialized.</p>
    }

    return (
        <div>
            <p>Program connected!</p>

            <p>Program ID: {program.programId.toBase58()}</p>
        </div>
    )
}
