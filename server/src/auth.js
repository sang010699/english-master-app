import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import jwt from 'jsonwebtoken';
import { query } from './db.js';

const here = path.dirname(fileURLToPath(import.meta.url));

function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const dir = path.resolve(here, '../data');
  const file = path.join(dir, 'jwt.secret');
  try {
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
    fs.mkdirSync(dir, { recursive: true });
    const s = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(file, s, { mode: 0o600 });
    return s;
  } catch {
    return crypto.randomBytes(48).toString('hex'); // chỉ tồn tại trong lần chạy này
  }
}
export const SECRET = loadSecret();

export const signUser = (user) => jwt.sign({ sub: user.id, k: 'auth' }, SECRET, { expiresIn: '30d' });
export const signExercise = (payload) => jwt.sign({ ...payload, k: 'exercise' }, SECRET, { expiresIn: '3h' });
export function verifyExercise(token) {
  try {
    const p = jwt.verify(String(token || ''), SECRET);
    return p.k === 'exercise' ? p : null;
  } catch { return null; }
}

export async function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Bạn cần đăng nhập.' });
  try {
    const p = jwt.verify(token, SECRET);
    if (p.k !== 'auth') throw new Error('bad token');
    const rows = await query('SELECT id, email, name, created_at FROM users WHERE id = $1', [p.sub]);
    if (!rows.length) return res.status(401).json({ error: 'Tài khoản không tồn tại.' });
    req.user = rows[0];
    next();
  } catch {
    res.status(401).json({ error: 'Phiên đăng nhập hết hạn, vui lòng đăng nhập lại.' });
  }
}

// Giới hạn tần suất đăng nhập đơn giản (chống dò mật khẩu).
const hits = new Map();
export function authLimiter(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < 60_000);
  if (arr.length >= (Number(process.env.AUTH_RATE_LIMIT) || 20)) return res.status(429).json({ error: 'Bạn thử quá nhiều lần. Hãy đợi một phút.' });
  arr.push(now); hits.set(key, arr);
  next();
}
