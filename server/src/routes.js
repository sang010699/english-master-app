import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { requireAuth, signUser, signExercise, verifyExercise, authLimiter } from './auth.js';
import { lessons, lessonById, LEVELS, SKILLS, wordPhon, knownWordsOf } from './content/index.js';
import { gradeWriting, gradeSpeaking, gradeSpeakingPhrase, gradeFree } from './grading.js';
import { toScore } from './text.js';
import { pickListening, pickExam, toPublic, gradeBank, buildReading, gradeReading, buildWriting, buildSpeaking } from './exercises.js';

const r = Router();
const asyncH = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/* ======================= Tiến độ & khóa/mở bài (nguồn sự thật duy nhất) ======================= */

async function loadScores(userId) {
  const rows = await query('SELECT lesson_id, skill, best_score::float8 AS best, attempts FROM skill_best WHERE user_id = $1', [userId]);
  const map = new Map();
  for (const row of rows) {
    if (!map.has(row.lesson_id)) map.set(row.lesson_id, {});
    map.get(row.lesson_id)[row.skill] = { best: Number(row.best), attempts: row.attempts };
  }
  return map;
}
const scoreOf = (map, lessonId, skill) => map.get(lessonId)?.[skill]?.best ?? null;
// Bài hoàn thành CHỈ khi cả 4 kỹ năng đạt đúng 10/10.
const isDone = (map, lessonId) => SKILLS.every((s) => (scoreOf(map, lessonId, s) ?? 0) >= 10);

function buildRoadmap(map) {
  return lessons.map((l, i) => {
    const done = isDone(map, l.id);
    const unlocked = i === 0 || isDone(map, lessons[i - 1].id);
    return {
      id: l.id, level: l.level, order: i, title: l.title, summary: l.summary,
      status: done ? 'done' : unlocked ? 'open' : 'locked',
      scores: Object.fromEntries(SKILLS.map((s) => [s, scoreOf(map, l.id, s)])),
      attempts: Object.fromEntries(SKILLS.map((s) => [s, map.get(l.id)?.[s]?.attempts ?? 0])),
    };
  });
}

function summarize(roadmap) {
  const done = roadmap.filter((x) => x.status === 'done').length;
  const current = roadmap.find((x) => x.status === 'open') || null;
  return { totalLessons: roadmap.length, lessonsDone: done, percent: Math.round((done / roadmap.length) * 100), current };
}

/** Middleware: bài học phải đang được mở khóa (kiểm tra ở SERVER trên mỗi request). */
const withLesson = asyncH(async (req, res, next) => {
  const lesson = lessonById.get(req.params.id);
  if (!lesson) return res.status(404).json({ error: 'Không tìm thấy bài học.' });
  const map = await loadScores(req.user.id);
  const roadmap = buildRoadmap(map);
  const entry = roadmap[lesson.order];
  if (entry.status === 'locked') {
    const prev = lessons[lesson.order - 1];
    return res.status(403).json({ error: 'LOCKED', message: `Bài này đang bị khóa. Hãy đạt 10/10 cả 4 kỹ năng ở bài "${prev.title}" để mở khóa.` });
  }
  req.lesson = lesson; req.mapBefore = map; req.roadmap = roadmap;
  next();
});

async function recordAttempt(userId, lessonId, skill, score, detail) {
  await query('INSERT INTO attempts (user_id, lesson_id, skill, score, detail) VALUES ($1,$2,$3,$4,$5::jsonb)', [userId, lessonId, skill, score, JSON.stringify(detail ?? {})]);
  await query(
    `INSERT INTO skill_best (user_id, lesson_id, skill, best_score, attempts) VALUES ($1,$2,$3,$4,1)
     ON CONFLICT (user_id, lesson_id, skill) DO UPDATE
       SET best_score = GREATEST(skill_best.best_score, EXCLUDED.best_score), attempts = skill_best.attempts + 1, updated_at = now()`,
    [userId, lessonId, skill, score],
  );
}

/** Ghi điểm + trả kết quả chuẩn cho mọi kỹ năng. */
async function finishAttempt(req, skill, graded, extra = {}) {
  const { lesson, mapBefore, user } = req;
  const wasDone = isDone(mapBefore, lesson.id);
  const brief = { correctCount: graded.correctCount, total: graded.total };
  await recordAttempt(user.id, lesson.id, skill, graded.score, brief);
  const mapAfter = await loadScores(user.id);
  const nowDone = isDone(mapAfter, lesson.id);
  const next = lessons[lesson.order + 1] || null;
  const skillScores = Object.fromEntries(SKILLS.map((s) => [s, scoreOf(mapAfter, lesson.id, s)]));
  return {
    skill, score: graded.score, perfect: graded.score >= 10,
    bestScore: scoreOf(mapAfter, lesson.id, skill),
    results: graded.results, correctCount: graded.correctCount, total: graded.total,
    skillScores, lessonCompleted: nowDone, justCompleted: nowDone && !wasDone,
    nextLesson: nowDone && next ? { id: next.id, title: next.title } : null,
    allCourseDone: nowDone && !next,
    ...extra,
  };
}

/* ======================= Tài khoản ======================= */

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, createdAt: u.created_at });

r.post('/auth/register', authLimiter, asyncH(async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!name || name.length > 50) return res.status(400).json({ error: 'Vui lòng nhập tên (tối đa 50 ký tự).' });
  if (!emailRe.test(email)) return res.status(400).json({ error: 'Email không hợp lệ.' });
  if (password.length < 6) return res.status(400).json({ error: 'Mật khẩu phải có ít nhất 6 ký tự.' });
  if ((await query('SELECT 1 FROM users WHERE email = $1', [email])).length) return res.status(409).json({ error: 'Email này đã được đăng ký.' });
  const hash = await bcrypt.hash(password, 10);
  const rows = await query('INSERT INTO users (email, name, password_hash) VALUES ($1,$2,$3) RETURNING id, email, name, created_at', [email, name, hash]);
  res.status(201).json({ token: signUser(rows[0]), user: publicUser(rows[0]) });
}));

r.post('/auth/login', authLimiter, asyncH(async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const rows = await query('SELECT * FROM users WHERE email = $1', [email]);
  if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
  res.json({ token: signUser(rows[0]), user: publicUser(rows[0]) });
}));

// Danh sách cấp độ công khai (cho trang chủ)
r.get('/levels', (_req, res) => res.json({
  totalLessons: lessons.length,
  levels: LEVELS.map((lv) => ({ ...lv, lessons: lessons.filter((l) => l.level === lv.level).length })),
}));

r.use(requireAuth);

r.get('/me', (req, res) => res.json({ user: publicUser(req.user) }));

r.patch('/me', asyncH(async (req, res) => {
  const name = String(req.body?.name || '').trim();
  if (!name || name.length > 50) return res.status(400).json({ error: 'Tên không hợp lệ (1–50 ký tự).' });
  const rows = await query('UPDATE users SET name = $1 WHERE id = $2 RETURNING id, email, name, created_at', [name, req.user.id]);
  res.json({ user: publicUser(rows[0]) });
}));

r.post('/me/password', asyncH(async (req, res) => {
  const { current, next } = req.body || {};
  if (String(next || '').length < 6) return res.status(400).json({ error: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
  const [u] = await query('SELECT password_hash FROM users WHERE id = $1', [req.user.id]);
  if (!(await bcrypt.compare(String(current || ''), u.password_hash))) return res.status(400).json({ error: 'Mật khẩu hiện tại không đúng.' });
  await query('UPDATE users SET password_hash = $1 WHERE id = $2', [await bcrypt.hash(String(next), 10), req.user.id]);
  res.json({ ok: true });
}));

r.post('/me/reset', asyncH(async (req, res) => {
  if (req.body?.confirm !== 'RESET') return res.status(400).json({ error: 'Thiếu xác nhận.' });
  await query('DELETE FROM skill_best WHERE user_id = $1', [req.user.id]);
  await query('DELETE FROM attempts WHERE user_id = $1', [req.user.id]);
  res.json({ ok: true });
}));

/* ======================= Lộ trình & bài học ======================= */

r.get('/roadmap', asyncH(async (req, res) => {
  const map = await loadScores(req.user.id);
  const roadmap = buildRoadmap(map);
  const levels = LEVELS.map((lv) => {
    const ls = roadmap.filter((x) => x.level === lv.level);
    const done = ls.filter((x) => x.status === 'done').length;
    return { ...lv, lessons: ls, done, total: ls.length, status: done === ls.length ? 'done' : ls.some((x) => x.status !== 'locked') ? 'open' : 'locked' };
  });
  res.json({ levels, summary: summarize(roadmap) });
}));

r.get('/lessons/:id', withLesson, (req, res) => {
  const l = req.lesson;
  const entry = req.roadmap[l.order];
  const next = lessons[l.order + 1];
  res.json({
    id: l.id, level: l.level, levelTitle: LEVELS[l.level].title, title: l.title, summary: l.summary,
    theory: l.theory, vocab: l.vocab, phrases: l.phrases,
    dialogue: { lines: l.dialogue.lines, vi: l.dialogue.vi },
    status: entry.status, scores: entry.scores, attempts: entry.attempts,
    next: next ? { id: next.id, title: next.title, locked: req.roadmap[next.order].status === 'locked' } : null,
    prev: l.order > 0 ? { id: lessons[l.order - 1].id, title: lessons[l.order - 1].title } : null,
  });
});

/* ---- Listening ---- */
r.get('/lessons/:id/listening', withLesson, (req, res) => {
  const items = pickListening(req.lesson);
  const questions = toPublic(items);
  const token = signExercise({ u: req.user.id, l: req.lesson.id, s: 'listening', ids: items.map((x) => x.id) });
  res.json({ token, questions });
});
r.post('/lessons/:id/listening/submit', withLesson, asyncH(async (req, res) => {
  const t = verifyExercise(req.body?.token);
  if (!t || t.u !== req.user.id || t.l !== req.lesson.id || t.s !== 'listening') return res.status(400).json({ error: 'Đề thi không hợp lệ hoặc đã hết hạn. Hãy tải lại bài nghe.' });
  res.json(await finishAttempt(req, 'listening', gradeBank(t.ids, req.body?.answers)));
}));

/* ---- Reading ---- */
r.get('/lessons/:id/reading', withLesson, (req, res) => res.json(buildReading(req.lesson)));
r.post('/lessons/:id/reading/submit', withLesson, asyncH(async (req, res) => {
  res.json(await finishAttempt(req, 'reading', gradeReading(req.lesson, req.body?.answers)));
}));

/* ---- Writing ---- */
r.get('/lessons/:id/writing', withLesson, (req, res) => res.json(buildWriting(req.lesson)));
r.post('/lessons/:id/writing/submit', withLesson, asyncH(async (req, res) => {
  const answers = Array.isArray(req.body?.answers) ? req.body.answers.map((a) => String(a ?? '').slice(0, 1200)) : [];
  const g = gradeWriting(req.lesson, answers, knownWordsOf(req.lesson));
  const correctCount = g.results.filter((x) => x.ok).length;
  res.json(await finishAttempt(req, 'writing', { ...g, correctCount, total: g.results.length }));
}));
// Kiểm tra thử từng câu (không ghi điểm, không ảnh hưởng mở khóa)
r.post('/lessons/:id/writing/check', withLesson, (req, res) => {
  const i = Number(req.body?.index);
  const task = req.lesson.writing[i];
  if (!task) return res.status(400).json({ error: 'Câu không hợp lệ.' });
  const answers = req.lesson.writing.map(() => '');
  answers[i] = String(req.body?.text ?? '').slice(0, 1200);
  const g = gradeWriting(req.lesson, answers, knownWordsOf(req.lesson));
  const one = g.results[i];
  res.json({ preview: true, ok: one.ok, errors: one.errors, explain: one.explain }); // không lộ đáp án mẫu
});

// Viết tự do: kiểm tra câu/đoạn văn bất kỳ (luyện thêm, KHÔNG tính vào điểm mở khóa)
r.post('/writing/free', asyncH(async (req, res) => {
  const text = String(req.body?.text || '').trim().slice(0, 2000);
  if (!text) return res.status(400).json({ error: 'Hãy nhập câu hoặc đoạn văn tiếng Anh cần kiểm tra.' });
  const g = gradeFree(text, { minSentences: 1, minWords: 1, requires: [] });
  res.json({ score: toScore(g.frac), ok: g.ok, errors: g.errors, words: (text.match(/[A-Za-z']+/g) || []).length });
}));

/* ---- Speaking ---- */
r.get('/lessons/:id/speaking', withLesson, (req, res) => res.json({ ...buildSpeaking(req.lesson), allowTyped: process.env.ALLOW_TYPED_SPEAKING === 'true' }));
const typedBlocked = (req) => req.body?.source === 'typed' && process.env.ALLOW_TYPED_SPEAKING !== 'true';
const TYPED_MSG = 'Phần Speaking yêu cầu nói bằng micro. Chế độ gõ chỉ dùng để thử nghiệm (ALLOW_TYPED_SPEAKING=true).';
r.post('/lessons/:id/speaking/check', withLesson, (req, res) => {
  if (typedBlocked(req)) return res.status(400).json({ error: TYPED_MSG });
  const p = req.lesson.phrases[Number(req.body?.index)];
  if (!p) return res.status(400).json({ error: 'Câu không hợp lệ.' });
  res.json({ index: Number(req.body.index), en: p.en, phon: p.phon, vi: p.vi, ...gradeSpeakingPhrase(req.body?.alternatives, p, wordPhon) });
});
r.post('/lessons/:id/speaking/submit', withLesson, asyncH(async (req, res) => {
  if (typedBlocked(req)) return res.status(400).json({ error: TYPED_MSG });
  const subs = Array.isArray(req.body?.transcripts) ? req.body.transcripts : [];
  const g = gradeSpeaking(req.lesson, subs, wordPhon);
  const correctCount = g.results.filter((x) => x.ok).length;
  res.json(await finishAttempt(req, 'speaking', { ...g, correctCount, total: g.results.length }));
}));

/* ======================= Kiểm tra tổng hợp theo cấp độ ======================= */

const EXAM_PASS = 8;
async function examContext(req, res) {
  const level = Number(req.params.level);
  const lv = LEVELS[level];
  if (!lv) { res.status(404).json({ error: 'Không có cấp độ này.' }); return null; }
  const map = await loadScores(req.user.id);
  const done = lessons.filter((l) => l.level === level && isDone(map, l.id));
  if (!done.length) {
    res.status(403).json({ error: 'LOCKED', message: 'Hãy hoàn thành (10/10 cả 4 kỹ năng) ít nhất một bài của cấp độ này để mở bài kiểm tra tổng hợp.' });
    return null;
  }
  return { level, lv, done, total: lessons.filter((l) => l.level === level).length };
}

r.get('/exam', asyncH(async (req, res) => {
  const map = await loadScores(req.user.id);
  const exams = LEVELS.map((lv) => {
    const ls = lessons.filter((l) => l.level === lv.level);
    const done = ls.filter((l) => isDone(map, l.id)).length;
    return { level: lv.level, title: lv.title, lessonsDone: done, lessonsTotal: ls.length, available: done > 0, best: scoreOf(map, `level-${lv.level}`, 'exam'), passScore: EXAM_PASS };
  });
  res.json({ exams });
}));

r.get('/exam/:level', asyncH(async (req, res) => {
  const ctx = await examContext(req, res);
  if (!ctx) return;
  const items = pickExam(ctx.done, 10);
  const token = signExercise({ u: req.user.id, l: `level-${ctx.level}`, s: 'exam', ids: items.map((x) => x.id) });
  res.json({ level: ctx.level, title: ctx.lv.title, passScore: EXAM_PASS, lessonsIncluded: ctx.done.length, lessonsTotal: ctx.total, token, questions: toPublic(items) });
}));

r.post('/exam/:level/submit', asyncH(async (req, res) => {
  const ctx = await examContext(req, res);
  if (!ctx) return;
  const t = verifyExercise(req.body?.token);
  if (!t || t.u !== req.user.id || t.l !== `level-${ctx.level}` || t.s !== 'exam') return res.status(400).json({ error: 'Đề thi không hợp lệ hoặc đã hết hạn.' });
  const g = gradeBank(t.ids, req.body?.answers);
  await recordAttempt(req.user.id, `level-${ctx.level}`, 'exam', g.score, { correctCount: g.correctCount, total: g.total });
  const map = await loadScores(req.user.id);
  res.json({ score: g.score, passed: g.score >= EXAM_PASS, passScore: EXAM_PASS, results: g.results, correctCount: g.correctCount, total: g.total, bestScore: scoreOf(map, `level-${ctx.level}`, 'exam') });
}));

/* ======================= Thống kê, lịch sử ======================= */

const skillLabel = { listening: 'Listening', speaking: 'Speaking', reading: 'Reading', writing: 'Writing', exam: 'Kiểm tra tổng hợp' };
const titleOf = (id) => (id.startsWith('level-') ? `Cấp độ ${id.slice(6)}: ${LEVELS[Number(id.slice(6))]?.title ?? ''}` : lessonById.get(id)?.title ?? id);

r.get('/stats', asyncH(async (req, res) => {
  const map = await loadScores(req.user.id);
  const roadmap = buildRoadmap(map);
  const summary = summarize(roadmap);
  const skillAvg = {};
  for (const s of SKILLS) {
    const vals = roadmap.map((x) => x.scores[s]).filter((v) => v !== null);
    skillAvg[s] = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
  }
  const recent = await query('SELECT id, lesson_id, skill, score::float8 AS score, created_at FROM attempts WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT 30', [req.user.id]);
  const [{ n }] = await query('SELECT COUNT(*)::int AS n FROM attempts WHERE user_id = $1', [req.user.id]);
  const days = (await query("SELECT DISTINCT to_char(created_at, 'YYYY-MM-DD') AS d FROM attempts WHERE user_id = $1 ORDER BY d DESC", [req.user.id])).map((x) => x.d);
  let streak = 0;
  const fmt = (d) => d.toISOString().slice(0, 10);
  const cursor = new Date();
  if (days[0] !== fmt(cursor)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  for (const d of days) {
    if (d === fmt(cursor)) { streak++; cursor.setUTCDate(cursor.getUTCDate() - 1); } else if (d < fmt(cursor)) break;
  }
  const lvl = LEVELS.map((lv) => {
    const ls = roadmap.filter((x) => x.level === lv.level);
    return { level: lv.level, title: lv.title, done: ls.filter((x) => x.status === 'done').length, total: ls.length };
  });
  res.json({
    summary, skillAvg, attemptsTotal: n, streak, levels: lvl,
    recent: recent.reverse().map((a) => ({ id: a.id, lessonId: a.lesson_id, lessonTitle: titleOf(a.lesson_id), skill: a.skill, score: a.score, createdAt: a.created_at })),
  });
}));

r.get('/history', asyncH(async (req, res) => {
  const skill = req.query.skill && [...SKILLS, 'exam'].includes(String(req.query.skill)) ? String(req.query.skill) : null;
  const rows = await query(
    `SELECT id, lesson_id, skill, score::float8 AS score, detail, created_at FROM attempts
     WHERE user_id = $1 ${skill ? 'AND skill = $2' : ''} ORDER BY created_at DESC, id DESC LIMIT 200`,
    skill ? [req.user.id, skill] : [req.user.id],
  );
  const map = await loadScores(req.user.id);
  res.json({
    attempts: rows.map((a) => ({ id: a.id, lessonId: a.lesson_id, lessonTitle: titleOf(a.lesson_id), skill: a.skill, skillLabel: skillLabel[a.skill], score: a.score, detail: a.detail, createdAt: a.created_at })),
    lessons: buildRoadmap(map).filter((x) => x.status !== 'locked' || Object.values(x.scores).some((v) => v !== null)),
  });
}));

export default r;
