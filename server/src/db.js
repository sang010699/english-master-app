// Cơ sở dữ liệu PostgreSQL.
//  - Nếu có DATABASE_URL  → dùng PostgreSQL thật (hoặc Supabase) qua thư viện "pg".
//  - Nếu không có         → dùng PGlite (PostgreSQL chạy ngay trong Node.js, lưu ở server/data/pgdata),
//                           không cần cài đặt gì thêm.
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
let impl = null;
export let dbMode = '';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS skill_best (
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id  TEXT NOT NULL,
  skill      TEXT NOT NULL CHECK (skill IN ('listening','speaking','reading','writing','exam')),
  best_score NUMERIC(3,1) NOT NULL CHECK (best_score >= 0 AND best_score <= 10),
  attempts   INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_id, skill)
);
CREATE TABLE IF NOT EXISTS attempts (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id  TEXT NOT NULL,
  skill      TEXT NOT NULL,
  score      NUMERIC(3,1) NOT NULL CHECK (score >= 0 AND score <= 10),
  detail     JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS attempts_user_idx ON attempts (user_id, created_at DESC);
`;

export async function initDb() {
  if (process.env.DATABASE_URL) {
    const pg = await import('pg');
    const pool = new pg.default.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: /supabase|sslmode=require/.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : undefined,
    });
    impl = { query: async (t, p) => (await pool.query(t, p)).rows, exec: async (t) => { await pool.query(t); } };
    dbMode = 'PostgreSQL (DATABASE_URL)';
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    const dir = process.env.PGLITE_DIR || path.resolve(here, '../data/pgdata');
    const inMemory = process.env.PGLITE_DIR === 'memory://';
    if (!inMemory) fs.mkdirSync(dir, { recursive: true });
    const db = new PGlite(inMemory ? undefined : dir);
    await db.waitReady;
    impl = { query: async (t, p) => (await db.query(t, p)).rows, exec: async (t) => { await db.exec(t); } };
    dbMode = 'PGlite (PostgreSQL nhúng)';
  }
  await impl.exec(SCHEMA);
}

export const query = (text, params = []) => impl.query(text, params);
