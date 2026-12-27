-- LocaleBench 90 天可撤回只读多语言规划简报表及查询索引
CREATE TABLE IF NOT EXISTS localebench_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_localebench_shares_owner_created ON localebench_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_localebench_shares_id_owner ON localebench_shares (id, owner_hash);
