# Token Vault — Project Status

**Status:** Functional educational full-stack MVP on Localnet  
**Learning milestone:** Week 6 — Testing and Robustness completed for the current educational scope  
**Next learning milestone:** Week 7, Day 1 — DeFi Fundamentals

## Overview

Token Vault is a full-stack Solana application that allows users to initialize a personal token vault, deposit SPL tokens, withdraw tokens, and view indexed transaction history. It demonstrates practical Solana program development, PDA-based authorization, CPI, event indexing, and wallet-connected frontend integration.

## Technology Stack

| Layer | Technologies |
|---|---|
| On-chain | Rust, Anchor, Solana, SPL Token |
| Testing | TypeScript, Mocha, Chai |
| Indexer | TypeScript, Anchor EventParser, Solana RPC |
| Database | PostgreSQL |
| API | Express |
| Frontend | Next.js, React, TypeScript, TanStack React Query |
| Wallet | Solana Wallet Adapter, Phantom |

## Architecture

```mermaid
flowchart TD
    U[User / Phantom Wallet] --> F[Next.js Frontend]
    F --> P[Anchor Token Vault Program]
    P -->|CPI| T[SPL Token Program]
    P -->|Program logs| I[Event Indexer]
    I --> D[(PostgreSQL)]
    D --> A[Express REST API]
    A --> F
    F -->|Balance queries| R[Solana RPC]
```

### On-chain program

- Program ID: `Cc7hoS89FAXLbGXXU4hBALCLkG6HamoNhAXjVxBNpJdf`
- Vault PDA seeds: `[b"vault", user, mint]`.
- Vault Authority PDA seeds: `[b"vault-authority", user]`.
- One vault per user and token mint.
- The vault is an SPL Token Account controlled by the Vault Authority PDA.
- Deposits use a CPI authorized by the user; withdrawals use PDA signer seeds.
- Account constraints validate relevant PDA and token-account relationships.
- Zero amounts are rejected with a custom `InvalidAmount` error.
- Successful deposit and withdrawal instructions emit events containing user, mint, vault and amount.

### Indexer and API

The indexer subscribes to program logs at confirmed commitment, ignores failed transactions, decodes Anchor events, and stores them in PostgreSQL. Duplicate insertion is prevented using the transaction signature and event index.

API endpoints:

- `GET /health`
- `GET /events`
- `GET /events/:user`

### Frontend

- Phantom wallet connection.
- Vault initialization and status display.
- SOL, user token and vault token balances.
- Deposit and withdrawal forms with amount validation and Max controls.
- Integer-based token amount parsing and formatting.
- Transaction history filtered by wallet and configured mint.
- Five-second event polling and query invalidation after successful operations.
- Automatic SOL and token balance refresh after successful in-app transactions.

## Testing

The latest user-reported Localnet result is **17 passing tests**.

Coverage includes:

- Vault initialization, deposits, withdrawals and event assertions.
- Incorrect token account ownership, mint, vault PDA and vault authority.
- Unauthorized withdrawal and duplicate initialization.
- Zero amounts, insufficient balances, full withdrawal and empty-vault withdrawal.
- Repeated deposits and balance preservation after rejected operations.
- A transaction containing a valid deposit followed by an invalid withdrawal, verifying rejection and unchanged token balances.

Fixtures create a fresh mint and token-account state for each test. Some negative tests verify rejection without asserting the exact error code. The multi-instruction atomicity test may fail during preflight simulation; actual on-chain failed-execution rollback has not been separately verified.

Run the test suite with the existing Localnet validator:

```bash
anchor test --skip-local-validator
```

Do not reset the existing validator merely to run tests.

## Current limitations

- Educational MVP, not audited or intended for production financial use.
- Live-only indexing; no historical backfill or guaranteed missed-event recovery.
- No finalized-event reconciliation or API pagination.
- API returns up to the latest 100 events.
- Event timestamps represent database ingestion time, not blockchain block time.
- Frontend uses a single configured token mint.
- SOL refresh covers successful in-app operations, not all external or failed transactions.
- Devnet deployment, final repository review, UI polish and production build verification remain pending.

## Learning progress

The current educational scope covers Solana accounts, Rust and Anchor fundamentals, PDAs, SPL Token, CPI, program security, testing, events, indexing and full-stack integration.

Week 6 is considered complete for progression to the next learning stage, not as a claim of exhaustive security coverage.

**Resume at Week 7, Day 1 — DeFi Fundamentals.** Week 7 introduces liquidity pools, constant-product AMMs, pool accounting, fees and stablecoin pools. Week 8 focuses on building an educational swap program.

## Remaining project work

- Final code review and targeted refactoring.
- Improve exact-error assertions where appropriate.
- Basic UI polish and portfolio documentation.
- Verify builds and deployment readiness.
- Deploy to Devnet only with explicit approval.

## Related documents

- `ROADMAP.md`: Token Vault implementation milestones.
- `AGENTS.md`: project-specific development instructions.
- `~/.codex/SOLANA_ROADMAP.md`: overall 12-week learning roadmap.

This document is a snapshot of current progress, not a replacement for either roadmap. It is based on the implementation discussed and the user's reported test results; the repository and test suite were not independently executed when preparing this document.
