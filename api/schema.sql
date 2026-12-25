-- Ufuq Almanasik backend tables (MySQL/MariaDB through PHP PDO).
-- Uses the existing Hostinger database; safe to run more than once.
CREATE TABLE IF NOT EXISTS ufuq_users (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'pic',
  division VARCHAR(32) DEFAULT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at VARCHAR(40) NOT NULL
);

CREATE TABLE IF NOT EXISTS ufuq_sessions (
  token_hash VARCHAR(64) NOT NULL PRIMARY KEY,
  user_id VARCHAR(40) NOT NULL,
  expires_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS ufuq_state (
  state_key VARCHAR(32) NOT NULL PRIMARY KEY,
  state_json LONGTEXT NOT NULL,
  version BIGINT NOT NULL DEFAULT 1,
  updated_at VARCHAR(40) NOT NULL
);

CREATE TABLE IF NOT EXISTS ufuq_agent_drafts (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  division VARCHAR(32) NOT NULL DEFAULT 'customer_service',
  service_type VARCHAR(64) NOT NULL DEFAULT 'general',
  lang VARCHAR(8) NOT NULL DEFAULT 'id',
  customer_name VARCHAR(120) DEFAULT NULL,
  customer_phone VARCHAR(40) DEFAULT NULL,
  input_payload LONGTEXT NOT NULL,
  admin_summary_id TEXT NOT NULL,
  reply_draft LONGTEXT NOT NULL,
  risk_flags TEXT DEFAULT NULL,
  priority VARCHAR(16) NOT NULL DEFAULT 'normal',
  status VARCHAR(24) NOT NULL DEFAULT 'pending_review',
  reviewed_by VARCHAR(120) DEFAULT NULL,
  reviewed_at VARCHAR(40) DEFAULT NULL,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  INDEX idx_ai_status_div (status, division),
  INDEX idx_ai_created (created_at)
);
