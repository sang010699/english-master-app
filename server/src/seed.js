// Tạo tài khoản mẫu để thử nghiệm:  demo@englishmaster.local / demo1234
//  - Bài l0-1: đã đạt 10/10 cả 4 kỹ năng  → hoàn thành.
//  - Bài l0-2: Listening 10, Speaking 8, Reading 9, Writing 10 → CHƯA hoàn thành, nên bài l1-1 vẫn bị khóa.
// Chạy: npm run seed   (có thể chạy lại nhiều lần, tài khoản mẫu sẽ được tạo lại)
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { initDb, query } from './db.js';

await initDb();
const email = 'demo@englishmaster.local';
await query('DELETE FROM users WHERE email = $1', [email]);
const [{ id }] = await query(
  'INSERT INTO users (email, name, password_hash) VALUES ($1,$2,$3) RETURNING id',
  [email, 'Học viên mẫu', await bcrypt.hash('demo1234', 10)],
);

const day = 864e5;
async function put(lesson, skill, score, daysAgo, tries = 1) {
  for (let t = 0; t < tries; t++) {
    const s = t === tries - 1 ? score : Math.max(0, score - 2 - t);
    await query(
      `INSERT INTO attempts (user_id, lesson_id, skill, score, detail, created_at) VALUES ($1,$2,$3,$4,'{"seed":true}', $5)`,
      [id, lesson, skill, s, new Date(Date.now() - daysAgo * day + t * 6e5).toISOString()],
    );
  }
  await query(
    'INSERT INTO skill_best (user_id, lesson_id, skill, best_score, attempts) VALUES ($1,$2,$3,$4,$5)',
    [id, lesson, skill, score, tries],
  );
}
await put('l0-1', 'listening', 10, 3, 2);
await put('l0-1', 'speaking', 10, 3, 3);
await put('l0-1', 'reading', 10, 2, 1);
await put('l0-1', 'writing', 10, 2, 2);
await put('l0-2', 'listening', 10, 1, 2);
await put('l0-2', 'speaking', 8, 1, 2);
await put('l0-2', 'reading', 9, 0, 2);
await put('l0-2', 'writing', 10, 0, 1);

console.log(`✅ Đã tạo tài khoản mẫu: ${email} / demo1234`);
process.exit(0);
