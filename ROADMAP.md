# Token Vault — Project Roadmap

## Project goal

Build a complete full-stack Solana application while developing practical Web3 engineering skills.

The project is intended for learning and portfolio demonstration, not production financial use.

## Phase 1 — Solana Program

Status: Completed

- [x] Initialize Anchor workspace.
- [x] Organize program modules.
- [x] Define custom errors.
- [x] Implement Vault PDA derivation.
- [x] Implement Vault Authority PDA derivation.
- [x] Implement vault initialization.
- [x] Implement token deposits.
- [x] Implement token withdrawals.
- [x] Implement regular CPI.
- [x] Implement signed CPI.
- [x] Implement account validation constraints.
- [x] Implement DepositEvent.
- [x] Implement WithdrawEvent.
- [x] Build and deploy program to Localnet.

## Phase 2 — Program Testing

Status: Completed for the educational MVP

- [x] Test vault initialization.
- [x] Test token deposits.
- [x] Test token withdrawals.
- [x] Verify token balances.
- [x] Parse transaction logs.
- [x] Verify deposit and withdrawal events.

Additional security testing may be considered during the final review.

## Phase 3 — Indexer and Backend

Status: Completed for the educational MVP

- [x] Initialize TypeScript indexer.
- [x] Configure PostgreSQL.
- [x] Create vault_events database schema.
- [x] Subscribe to Solana program logs.
- [x] Parse Anchor events.
- [x] Ignore failed transactions.
- [x] Store events in PostgreSQL.
- [x] Prevent duplicate event insertion.
- [x] Implement Express REST API.
- [x] Implement health endpoint.
- [x] Implement global events endpoint.
- [x] Implement user-specific events endpoint.
- [x] Verify API responses.

## Phase 4 — Frontend Integration

Status: In progress — nearly complete

- [x] Initialize Next.js application.
- [x] Configure Solana Wallet Adapter.
- [x] Connect Phantom wallet.
- [x] Configure TanStack React Query.
- [x] Configure Anchor Provider.
- [x] Import program IDL and TypeScript types.
- [x] Implement PDA derivation utilities.
- [x] Create local test token mint.
- [x] Create and fund user token account.
- [x] Display wallet SOL balance.
- [x] Display user token balance.
- [x] Display vault token balance.
- [x] Display vault initialization status.
- [x] Implement vault initialization hook.
- [x] Implement vault initialization button.
- [x] Implement precise token amount formatting.
- [x] Implement precise token amount parsing.
- [x] Implement deposit mutation.
- [x] Implement deposit form.
- [x] Implement withdrawal mutation.
- [x] Implement withdrawal form.
- [x] Implement frontend amount validation.
- [x] Implement Max amount functionality.
- [x] Refresh token balances after transactions.
- [x] Verify deposit from frontend.
- [x] Verify withdrawal from frontend.
- [x] Verify frontend transactions are indexed.
- [ ] Verify transaction history implementation.
- [ ] Implement automatic SOL balance refresh.

## Current milestone

Transaction History Integration

The previous session provided implementation instructions for:

- `frontend/types/vault-event.ts`
- `frontend/hooks/useVaultEvents.ts`
- `frontend/components/TransactionHistory.tsx`
- Adding TransactionHistory to the main page.
- Invalidating transaction history queries after deposits and withdrawals.
- Polling the indexer API every five seconds.

The implementation has not yet been explicitly verified.

Inspect the repository to determine whether these changes are already present.

Do not rewrite existing working code.

## Last verified state

Network: Localnet

Test token decimals: 9

Initial user token balance: 1000 tokens.

Successfully completed transactions:

1. Deposit: 10 tokens.
2. Withdraw: 5 tokens.

Both events were successfully retrieved from the indexer REST API.

Expected balances after these transactions:

- User token balance: 995 tokens.
- Vault token balance: 5 tokens.

These balances are historical expectations and should
