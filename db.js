import Database from 'better-sqlite3';
const db = new Database('data.db'); db.pragma('journal_mode = wal');
db.exec(`
CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY, msisdn TEXT, amount REAL, plan TEXT, status TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS vouchers (code TEXT PRIMARY KEY, plan TEXT, msisdn TEXT, issued_at TEXT, expires_at TEXT, redeemed_by TEXT, redeemed_at TEXT, status TEXT DEFAULT 'ISSUED');
CREATE TABLE IF NOT EXISTS agents (id TEXT PRIMARY KEY, name TEXT, phone TEXT, area TEXT, lat REAL, lng REAL, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS payouts (id TEXT PRIMARY KEY, agent_id TEXT, amount REAL, period TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
`);
export default db;
