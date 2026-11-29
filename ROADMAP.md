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
- [x] Verify transaction history implementation.
- [ ] Implement automatic SOL balance refresh.

## Current milestone

Automatic SOL Balance Refresh

Transaction History Integration was verified manually on Localnet. New deposit
and withdrawal entries appeared in the frontend without a manual page refresh.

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

These balances are historical expectations and should be verified against the current blockchain state.

## Phase 5 — Code Review and Refactoring

Status: Pending

- [ ] Review on-chain account validation.
- [ ] Review PDA derivation and signing logic.
- [ ] Review token transfer authorization.
- [ ] Review transaction error handling.
- [ ] Review token amount precision.
- [ ] Review React Query cache invalidation.
- [ ] Reduce unnecessary duplication between hooks.
- [ ] Reduce unnecessary duplication between forms.
- [ ] Review environment configuration.
- [ ] Ensure secrets are excluded from Git.
- [ ] Verify frontend production build.
- [ ] Verify indexer build.
- [ ] Perform final end-to-end testing.

Avoid unnecessary abstractions and architectural changes.

## Phase 6 — Basic UI Improvements

Status: Pending

- [ ] Organize the application into a clean dashboard.
- [ ] Improve wallet and vault balance presentation.
- [ ] Improve deposit and withdrawal forms.
- [ ] Improve transaction history presentation.
- [ ] Improve loading, error, and empty states.
- [ ] Ensure basic responsive behavior.

Do not spend excessive time on visual design.

## Phase 7 — Documentation

Status: Pending

- [ ] Write project README.
- [ ] Explain project architecture.
- [ ] Document Vault and Vault Authority PDAs.
- [ ] Explain deposit and withdrawal flows.
- [ ] Explain event indexing.
- [ ] Document prerequisites and local setup.
- [ ] Document environment variables using safe examples.
- [ ] Document database setup.
- [ ] Document testing instructions.
- [ ] Document current limitations.
- [ ] Add application screenshots.

## Phase 8 — Deployment

Status: Pending

- [ ] Review Devnet deployment requirements.
- [ ] Deploy Anchor program to Devnet.
- [ ] Create Devnet test token mint.
- [ ] Configure Devnet frontend environment.
- [ ] Configure Devnet indexer connection.
- [ ] Verify end-to-end functionality on Devnet.
- [ ] Evaluate affordable hosting.
- [ ] Prepare portfolio demonstration.

Deployment requires explicit user approval.
Do not deploy to Mainnet.

## Known limitations

- Live-only event indexing.
- No historical backfill.
- No guaranteed missed-event recovery.
- No finalized-event reconciliation.
- No pagination.
- Latest 100 events returned by the API.
- Database insertion time instead of blockchain block time.
- Basic frontend styling.
- Single configured token mint.
- No production security audit.

These limitations are acceptable for the educational MVP.
Do not overengineer the project.

## Global Learning Roadmap

The authoritative Solana learning plan is maintained at:

`~/.codex/SOLANA_ROADMAP.md`

This file tracks Token Vault implementation only.

Follow the global roadmap for the broader 12-week
Solana and Anchor learning journey.

Do not skip security and testing milestones.

## Roadmap maintenance rules

- Update milestones only after verification.
- Distinguish implemented and tested functionality.
- Do not mark planned work as completed.
- Inspect actual repository files before assuming a task is missing.
- Continue one step at a time.
- Obtain user approval before modifying this roadmap.

