# Token Vault — Project Instructions

## Project objective

This is an educational full-stack Solana project designed to develop practical Web3 engineering skills.

The goal is to understand how an on-chain program, indexer, database, REST API, and frontend work together.

Follow the global mentoring and learning instructions.

## Project structure

- `programs/token-vault/`: Rust and Anchor program.
- `tests/`: TypeScript integration tests.
- `indexer/`: Event indexer and Express REST API.
- `frontend/`: Next.js application.
- `target/idl/`: Generated Anchor IDL.
- `target/types/`: Generated TypeScript program types.
- `ROADMAP.md`: Project progress and remaining milestones.

## Technical stack

### Blockchain

- Solana
- Rust
- Anchor 1.1.2
- anchor-spl 1.1.2
- Traditional SPL Token Program
- Localnet during development

### Indexer and backend

- Node.js
- TypeScript
- Anchor EventParser and BorshCoder
- Solana RPC log subscriptions
- PostgreSQL
- Express
- Yarn

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Phantom Wallet
- Solana Wallet Adapter
- Anchor Client
- TanStack React Query
- pnpm

The frontend does not use a `src/` directory.

## On-chain architecture

Program ID:

`Cc7hoS89FAXLbGXXU4hBALCLkG6HamoNhAXjVxBNpJdf`

### Vault PDA

Seeds:

- `b"vault"`
- User public key
- Mint public key

Each user has a separate vault for each token mint.

The vault is an SPL Token Account.

### Vault Authority PDA

Seeds:

- `b"vault-authority"`
- User public key

The vault authority controls the vault token account.

It does not have a private key.

### Instructions

- `initialize_vault`: Creates and initializes the vault token account.
- `deposit`: Transfers tokens from the user's token account to the vault.
- `withdraw`: Transfers tokens from the vault to the user's token account.

Deposit uses a regular CPI with the user as transfer authority.

Withdrawal uses a signed CPI with the vault authority PDA as transfer authority.

### Events

- `DepositEvent`
- `WithdrawEvent`

Both events contain:

- User public key
- Mint public key
- Vault public key
- Amount in base units

Events are emitted after successful token transfers.

## Indexer architecture

The indexer subscribes to program logs using Solana RPC.

It parses Anchor events and stores them in PostgreSQL.

The `vault_events` table uses a unique constraint on `(signature, event_index)` to prevent duplicate events.

Failed transactions must not be indexed.

The indexer currently uses confirmed commitment.

REST API endpoints:

- `GET /health`
- `GET /events`
- `GET /events/:user`

The API runs locally on port 3001.

Current limitations:

- Live event indexing only.
- No historical backfill.
- No guaranteed recovery of missed events.
- No pagination.
- No finalized-event reconciliation.
- `created_at` represents database insertion time.

These limitations are acceptable for the current educational MVP.

Do not introduce production-grade infrastructure unless explicitly requested.

## Frontend architecture

The frontend reads current balances directly from Solana RPC.

Transaction history is retrieved from the indexer REST API.

Existing functionality includes:

- Wallet connection.
- SOL balance display.
- Anchor program initialization.
- PDA derivation.
- User token balance.
- Vault token balance.
- Vault initialization.
- Token deposit.
- Token withdrawal.

Use TanStack React Query for server-state management.

Use bigint and BN for token amounts.

Never use floating-point arithmetic for token amount conversions.

Use the existing token formatting and parsing utilities.

## Development environment

- Operating system: CachyOS Linux.
- Solana RPC: `http://127.0.0.1:8899`
- Indexer API: `http://localhost:3001`
- PostgreSQL database: `token_vault_indexer`
- Test token decimals: 9

Inspect existing environment configuration without exposing secrets.

Do not reset the local validator because existing mint accounts, token accounts, vaults, and transaction history may depend on its state.

## Engineering decisions

- Prioritize Web3 learning over frontend styling.
- Keep the implementation simple and understandable.
- Preserve existing account validation constraints.
- Treat on-chain validation as authoritative.
- Do not treat frontend validation as a security boundary.
- Keep token amounts precise throughout the application.
- Preserve the existing package managers.
- Inspect actual IDL definitions before constructing Anchor instructions.
- Avoid changing dependency versions unnecessarily.

## Workflow

Before starting a new task:

1. Read ROADMAP.md if available.
2. Inspect the relevant implementation.
3. Identify the current verified milestone.
4. Explain the next logical step in Arabic.
5. Wait for the user's approval before modifying files.

Do not automatically complete the entire roadmap.

Do not restart the project or replace existing working implementations.

Update ROADMAP.md only after milestones have been verified and the user has authorized the update.
