import "dotenv/config"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { BorshCoder, EventParser, web3, type Idl } from "@anchor-lang/core"
import { saveEvent } from "./events.js"
import { startApi } from "./api.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function main() {
    const idlPath = path.resolve(__dirname, "../../target/idl/token_vault.json")

    const idlContent = await readFile(idlPath, "utf-8")
    const idl = JSON.parse(idlContent) as Idl

    const rpcUrl = process.env.SOLANA_RPC_URL

    if (!rpcUrl) {
        throw new Error("SOLANA_RPC_URL is missing")
    }

    const connection = new web3.Connection(rpcUrl, "confirmed")
    const programId = new web3.PublicKey(idl.address)
    const coder = new BorshCoder(idl)
    const eventParser = new EventParser(programId, coder)

    console.log("Indexer started!")
    console.log("Listening to program:", programId.toBase58())

    connection.onLogs(
        programId,
        async (logs, context) => {
            if (logs.err) return

            try {
                const events = eventParser.parseLogs(logs.logs)

                let eventIndex = 0

                for (const event of events) {
                    const currentIndex = eventIndex++

                    if (
                        event.name !== "DepositEvent" &&
                        event.name !== "WithdrawEvent"
                    ) {
                        continue
                    }

                    const inserted = await saveEvent({
                        signature: logs.signature,
                        eventIndex: currentIndex,
                        eventType:
                            event.name === "DepositEvent"
                                ? "deposit"
                                : "withdraw",
                        userAddress: event.data.user.toBase58(),
                        mintAddress: event.data.mint.toBase58(),
                        vaultAddress: event.data.vault.toBase58(),
                        amount: event.data.amount.toString(),
                    })

                    if (inserted) {
                        console.log("Event saved:", event.name)
                        console.log("Signature:", logs.signature)
                    } else {
                        console.log("Duplicate event ignored")
                    }
                }
            } catch (error) {
                console.error("Failed to process events:", error)
            }
        },
        "confirmed",
    )

    startApi()
}

main().catch(console.error)
