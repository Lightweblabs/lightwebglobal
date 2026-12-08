import pg from "pg";
import "dotenv/config";
const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  user: process.env.DB_USER || undefined,
  host: process.env.DB_HOST || undefined,
  database: process.env.DB_NAME || undefined,
  password: process.env.DB_PASSWORD || undefined,
  port: Number(process.env.DB_PORT || 5432),
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
});
pool.on("error", (error) => console.error("Unexpected PostgreSQL pool error:", error.message));
export async function initializeDatabase() {
  await pool.query(`CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    member_id VARCHAR(32) UNIQUE NOT NULL,
    full_name VARCHAR(180) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    account_type VARCHAR(32) NOT NULL CHECK (account_type IN ('Investor','Community Member','Partner')),
    phone VARCHAR(40) NOT NULL,
    country VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    occupation VARCHAR(150) NOT NULL,
    company VARCHAR(180),
    profile_picture TEXT,
    investment_type VARCHAR(100),
    investment_range VARCHAR(100),
    source_of_funds VARCHAR(100),
    referral VARCHAR(100),
    consent_terms BOOLEAN NOT NULL DEFAULT FALSE,
    consent_privacy BOOLEAN NOT NULL DEFAULT FALSE,
    consent_marketing BOOLEAN NOT NULL DEFAULT FALSE,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    verification_code_hash TEXT,
    verification_expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  const migrations = [
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS investment_type VARCHAR(100)",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS investment_range VARCHAR(100)",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS source_of_funds VARCHAR(100)",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS referral VARCHAR(100)",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS consent_terms BOOLEAN NOT NULL DEFAULT FALSE",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS consent_privacy BOOLEAN NOT NULL DEFAULT FALSE",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS consent_marketing BOOLEAN NOT NULL DEFAULT FALSE",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()"
  ];
  for (const sql of migrations) await pool.query(sql);
  await pool.query(`CREATE TABLE IF NOT EXISTS posts (
    id BIGSERIAL PRIMARY KEY, title VARCHAR(240) NOT NULL, body TEXT NOT NULL,
    created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query(`CREATE TABLE IF NOT EXISTS staff (
    id BIGSERIAL PRIMARY KEY, full_name VARCHAR(180) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL, password_hash TEXT NOT NULL,
    role VARCHAR(40) NOT NULL DEFAULT 'Staff',
    approved BOOLEAN NOT NULL DEFAULT FALSE, email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query(`CREATE TABLE IF NOT EXISTS notifications (
    id BIGSERIAL PRIMARY KEY, user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(180) NOT NULL, body TEXT NOT NULL, read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query(`CREATE TABLE IF NOT EXISTS documents (
    id BIGSERIAL PRIMARY KEY, user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(240) NOT NULL, file_url TEXT NOT NULL, status VARCHAR(40) NOT NULL DEFAULT 'Submitted',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query(`CREATE TABLE IF NOT EXISTS investments (
    id BIGSERIAL PRIMARY KEY, user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    reference VARCHAR(80), investment_type VARCHAR(120), amount NUMERIC(18,2),
    currency VARCHAR(8) DEFAULT 'NGN', status VARCHAR(40) DEFAULT 'Pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  // Safe additive migrations for installations created by earlier project versions.
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS document_type VARCHAR(100) DEFAULT 'Other'`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS description TEXT`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS uploaded_by VARCHAR(20) NOT NULL DEFAULT 'Member'`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS reviewed_by BIGINT REFERENCES users(id) ON DELETE SET NULL`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS review_note TEXT`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`);
  await pool.query(`ALTER TABLE documents ADD COLUMN IF NOT EXISTS cloudinary_public_id TEXT`);
  await pool.query(`ALTER TABLE investments ADD COLUMN IF NOT EXISTS description TEXT`);
  await pool.query(`ALTER TABLE investments ADD COLUMN IF NOT EXISTS start_date DATE`);
  await pool.query(`ALTER TABLE investments ADD COLUMN IF NOT EXISTS maturity_date DATE`);
  await pool.query(`ALTER TABLE investments ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`);
  await pool.query(`ALTER TABLE notifications ADD COLUMN IF NOT EXISTS category VARCHAR(40) NOT NULL DEFAULT 'Account'`);
  await pool.query(`ALTER TABLE notifications ADD COLUMN IF NOT EXISTS link VARCHAR(500)`);
  await pool.query(`ALTER TABLE notifications ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`);
  await pool.query(`CREATE TABLE IF NOT EXISTS notification_preferences (
    user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    account_updates BOOLEAN NOT NULL DEFAULT TRUE,
    community_updates BOOLEAN NOT NULL DEFAULT TRUE,
    email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'Published'`);
  await pool.query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`);
}
export default pool;
