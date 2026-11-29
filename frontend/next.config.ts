import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        agentFeedback: true,
    },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
        resolveAlias: {
            fs: {
                browser: "./lib/empty.ts",
            },
        },
    },
}

export default nextConfig
