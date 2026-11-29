import express from "express"
import cors from "cors"
import { pool } from "./db.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", async (_req, res) => {
    try {
        await pool.query("SELECT 1")

        res.json({
            status: "ok",
            database: "connected",
        })
    } catch (error) {
        console.error(error)

        res.status(503).json({
            status: "error",
            database: "disconnected",
        })
    }
})

app.get("/events", async (_req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM vault_events
            ORDER BY id DESC
            LIMIT 100
        `)

        res.json(result.rows)
    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: "Failed to fetch events",
        })
    }
})

app.get("/events/:user", async (req, res) => {
    try {
        const { user } = req.params

        const result = await pool.query(
            `
            SELECT *
            FROM vault_events
            WHERE user_address = $1
            ORDER BY id DESC
            LIMIT 100
            `,
            [user],
        )

        res.json(result.rows)
    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: "Failed to fetch user events",
        })
    }
})

export function startApi() {
    const port = Number(process.env.API_PORT ?? 3001)

    app.listen(port, "127.0.0.1", () => {
        console.log(`API running on http://localhost:${port}`)
    })
}
