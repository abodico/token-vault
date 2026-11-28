CREATE TABLE IF NOT EXISTS vault_events (
    id BIGSERIAL PRIMARY KEY,
    signature TEXT NOT NULL,
    event_index INTEGER NOT NULL,
    event_type TEXT NOT NULL
        CHECK (event_type IN ('deposit', 'withdraw')),
    user_address TEXT NOT NULL,
    mint_address TEXT NOT NULL,
    vault_address TEXT NOT NULL,
    amount NUMERIC(20, 0) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (signature, event_index)
);

CREATE INDEX IF NOT EXISTS idx_vault_events_user
ON vault_events(user_address);