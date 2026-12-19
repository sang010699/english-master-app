// Kiểm thử end-to-end: đăng ký, chấm điểm 4 kỹ năng, khóa/mở bài, lưu tiến độ.
// Chạy: npm test
import test from 'node:test';
import assert from 'node:assert/strict';

process.env.PGLITE_DIR = 'memory://';
process.env.JWT_SECRET = 'test-secret';
process.env.AUTH_RATE_LIMIT = '1000';

const { createApp } = await import('../src/index.js');
const { lessons, lessonById } = await import('../src/content/index.js');
const { findBankItem } = await import('../src/exercises.js');

const app = await createApp();
const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}/api`;
test.after(() => server.close());

async function api(method, url, body, token) {
  const res = await fetch(base + url, {
    method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

// ----- Đáp án đúng/sai được lấy từ nội dung gốc (chỉ dùng trong bài test) -----
async function doListening(lid, token, correct = true) {
  const { data } = await api('GET', `/lessons/${lid}/listening`, null, token);
  const answers = {};
  for (const q of data.questions) {
    assert.equal(q.correct, undefined, 'đề không được chứa đáp án');
    const it = findBankItem(q.id);
    answers[q.id] = correct ? it.correct : q.options.find((o) => o !== it.correct);
  }
  return api('POST', `/lessons/${lid}/listening/submit`, { token: data.token, answers }, token);
}
async function doReading(lid, token, correct = true) {
  const l = lessonById.get(lid);
  const answers = {};
  l.reading.questions.forEach((q, i) => {
    answers[`r${i}`] = correct ? (q.type === 'mcq' ? q.answer : q.answers[0]) : 'zzz';
  });
  return api('POST', `/lessons/${lid}/reading/submit`, { answers }, token);
}
async function doWriting(lid, token, correct = true) {
  const l = lessonById.get(lid);
  const answers = l.writing.map((t) => (correct ? (t.kind === 'free' ? t.spec.sample : t.answers[0]) : 'wrong'));
  return api('POST', `/lessons/${lid}/writing/submit`, { answers }, token);
}
async function doSpeaking(lid, token, correct = true) {
  const l = lessonById.get(lid);
  const transcripts = l.phrases.map((p, i) => [correct || i > 0 ? p.en.toLowerCase().replace(/[.,?!]/g, '') : 'banana split']);
  return api('POST', `/lessons/${lid}/speaking/submit`, { transcripts }, token);
}
const doAll = async (lid, token) => { for (const f of [doListening, doReading, doWriting, doSpeaking]) await f(lid, token); };

let token, token2;

test('đăng ký / đăng nhập / validate', async () => {
  assert.equal((await api('POST', '/auth/register', { name: '', email: 'x', password: '1' })).status, 400);
  const r = await api('POST', '/auth/register', { name: 'An', email: 'an@test.com', password: 'secret1' });
  assert.equal(r.status, 201);
  token = r.data.token;
  assert.equal((await api('POST', '/auth/register', { name: 'An', email: 'AN@test.com', password: 'secret1' })).status, 409);
  assert.equal((await api('POST', '/auth/login', { email: 'an@test.com', password: 'wrong!!' })).status, 401);
  const l = await api('POST', '/auth/login', { email: 'an@test.com', password: 'secret1' });
  assert.equal(l.status, 200);
  assert.equal((await api('GET', '/roadmap')).status, 401);
});

test('nội dung: 11 cấp độ, mọi bài đều có đủ 4 kỹ năng', () => {
  assert.equal(new Set(lessons.map((l) => l.level)).size, 11);
  for (const l of lessons) {
    assert.ok(l.vocab.length >= 6 && l.phrases.length >= 4, l.id);
    assert.ok(l.dialogue.questions.length >= 2, l.id);
    assert.ok(l.reading.questions.length >= 5, l.id);
    assert.ok(l.writing.length >= 3, l.id);
    for (const q of l.reading.questions) if (q.type === 'mcq') assert.ok(q.options.length >= 3 && new Set(q.options).size === q.options.length, `${l.id}: ${q.q}`);
  }
});

test('chỉ bài đầu tiên mở, các bài sau bị khóa (server chặn)', async () => {
  const { data } = await api('GET', '/roadmap', null, token);
  const flat = data.levels.flatMap((x) => x.lessons);
  assert.equal(flat[0].status, 'open');
  assert.ok(flat.slice(1).every((x) => x.status === 'locked'));
  const locked = await api('GET', '/lessons/l0-2', null, token);
  assert.equal(locked.status, 403);
  for (const s of ['listening', 'reading', 'writing', 'speaking']) assert.equal((await api('GET', `/lessons/l0-2/${s}`, null, token)).status, 403, s);
  assert.equal((await doReading('l0-2', token)).status, 403);
  assert.equal((await api('POST', '/lessons/l0-2/writing/submit', { answers: [] }, token)).status, 403);
});

test('điểm không phải 10 → bài tiếp theo vẫn khóa (ví dụ L10 S8 R10 W9)', async () => {
  // Listening 10, Reading 10, Writing sai 1 câu, Speaking sai 1 câu
  assert.equal((await doListening('l0-1', token)).data.score, 10);
  assert.equal((await doReading('l0-1', token)).data.score, 10);
  const l = lessonById.get('l0-1');
  const ans = l.writing.map((t) => t.answers[0]);
  ans[3] = 'D is four dog.'; // sai 1 câu
  const w = await api('POST', '/lessons/l0-1/writing/submit', { answers: ans }, token);
  assert.ok(w.data.score < 10, `writing = ${w.data.score}`);
  assert.ok(w.data.results[3].errors.length > 0);
  assert.ok(w.data.results[3].explain, 'phải có giải thích tiếng Việt');
  const s = await doSpeaking('l0-1', token, false);
  assert.ok(s.data.score < 10 && s.data.score > 0, `speaking = ${s.data.score}`);
  assert.ok(s.data.results[0].errors.length > 0);
  assert.equal(s.data.lessonCompleted, false);
  const rm = (await api('GET', '/roadmap', null, token)).data.levels.flatMap((x) => x.lessons);
  assert.equal(rm[1].status, 'locked');
  assert.equal((await api('GET', '/lessons/l0-2', null, token)).status, 403);
});

test('làm lại nhiều lần: điểm tốt nhất được giữ, điểm thấp hơn không hạ điểm cũ', async () => {
  const bad = await doReading('l0-1', token, false);
  assert.ok(bad.data.score < 10);
  assert.equal(bad.data.bestScore, 10, 'best vẫn là 10');
  assert.ok(bad.data.results.every((x) => x.why), 'có giải thích cho từng câu');
});

test('client không thể tự gửi điểm / nộp bài nghe với đề giả', async () => {
  const r = await api('POST', '/lessons/l0-1/listening/submit', { score: 10, token: 'fake', answers: {} }, token);
  assert.equal(r.status, 400);
  // token của tài khoản khác không dùng được
  const r2 = await api('POST', '/auth/register', { name: 'B', email: 'b@test.com', password: 'secret1' });
  token2 = r2.data.token;
  const { data } = await api('GET', '/lessons/l0-1/listening', null, token);
  const stolen = await api('POST', '/lessons/l0-1/listening/submit', { token: data.token, answers: {} }, token2);
  assert.equal(stolen.status, 400);
  // chỉ gửi 1 câu đúng không thể được 10 điểm
  const it = findBankItem(data.questions[0].id);
  const partial = await api('POST', '/lessons/l0-1/listening/submit', { token: data.token, answers: { [data.questions[0].id]: it.correct } }, token);
  assert.ok(partial.data.score < 10);
  // gõ thay vì nói bị chặn
  const typed = await api('POST', '/lessons/l0-1/speaking/submit', { source: 'typed', transcripts: [] }, token);
  assert.equal(typed.status, 400);
});

test('đạt 10/10 cả 4 kỹ năng → mở khóa bài kế tiếp', async () => {
  const w = await doWriting('l0-1', token);
  assert.equal(w.data.score, 10, JSON.stringify(w.data.results.filter((x) => !x.ok)));
  const s = await doSpeaking('l0-1', token);
  assert.equal(s.data.score, 10);
  assert.equal(s.data.lessonCompleted, true);
  assert.equal(s.data.justCompleted, true);
  assert.equal(s.data.nextLesson.id, 'l0-2');
  assert.equal((await api('GET', '/lessons/l0-2', null, token)).status, 200);
  // tài khoản khác dữ liệu riêng
  assert.equal((await api('GET', '/lessons/l0-2', null, token2)).status, 403);
});

test('đăng nhập lại vẫn giữ tiến độ', async () => {
  const l = await api('POST', '/auth/login', { email: 'an@test.com', password: 'secret1' });
  const rm = (await api('GET', '/roadmap', null, l.data.token)).data;
  assert.equal(rm.summary.lessonsDone, 1);
  assert.equal(rm.levels[0].lessons[0].status, 'done');
});

test('hoàn thành TOÀN BỘ khóa học: mọi bài đạt 10/10 mở được bài kế tiếp', async () => {
  const r = await api('POST', '/auth/register', { name: 'Full', email: 'full@test.com', password: 'secret1' });
  const t = r.data.token;
  for (const l of lessons) {
    const pre = await api('GET', `/lessons/${l.id}`, null, t);
    assert.equal(pre.status, 200, `${l.id} phải mở`);
    const results = [await doListening(l.id, t), await doReading(l.id, t), await doWriting(l.id, t), await doSpeaking(l.id, t)];
    results.forEach((x, i) => assert.equal(x.data.score, 10, `${l.id} kỹ năng #${i}: ${JSON.stringify(x.data.results?.filter((y) => !y.ok))}`));
    assert.equal(results[3].data.lessonCompleted, true);
  }
  const rm = (await api('GET', '/roadmap', null, t)).data;
  assert.equal(rm.summary.percent, 100);
  const stats = (await api('GET', '/stats', null, t)).data;
  assert.equal(stats.summary.lessonsDone, lessons.length);
  assert.ok(stats.attemptsTotal >= lessons.length * 4);
});

test('kiểm tra tổng hợp theo cấp độ + lịch sử', async () => {
  assert.equal((await api('GET', '/exam/5', null, token)).status, 403);
  const ex = await api('GET', '/exam/0', null, token);
  assert.equal(ex.status, 200);
  const answers = {};
  for (const q of ex.data.questions) answers[q.id] = findBankItem(q.id).correct;
  const sub = await api('POST', '/exam/0/submit', { token: ex.data.token, answers }, token);
  assert.equal(sub.data.score, 10);
  assert.equal(sub.data.passed, true);
  const h = await api('GET', '/history', null, token);
  assert.ok(h.data.attempts.length >= 5);
  assert.ok(h.data.attempts.some((a) => a.skill === 'exam'));
});

test('chấm Writing: chỉ ra lỗi cụ thể bằng tiếng Việt', async () => {
  const r = await api('POST', '/auth/register', { name: 'W', email: 'w@test.com', password: 'secret1' });
  const t = r.data.token;
  const cases = [
    ['l0-1', 3, 'd is for dog', /viết hoa|dấu câu/i],
    ['l0-1', 3, 'D is for dgo.', /Sai|Thiếu|Thừa/],
  ];
  for (const [lid, idx, text, re] of cases) {
    const { data } = await api('POST', `/lessons/${lid}/writing/check`, { index: idx, text }, t);
    assert.equal(data.ok, false);
    assert.ok(data.errors.some((e) => re.test(e.msg)), JSON.stringify(data));
  }
  // câu có thể chấp nhận dạng rút gọn
  await doAll('l0-1', t); await doAll('l0-2', t); await doAll('l1-1', t); await doAll('l1-2', t); await doAll('l2-1', t); await doAll('l2-2', t);
  const ok = await api('POST', '/lessons/l3-1/writing/check', { index: 1, text: "She isn't late." }, t);
  assert.equal(ok.data.ok, true, JSON.stringify(ok.data));
});

test('API công khai /levels và Viết tự do /writing/free', async () => {
  const lv = await api('GET', '/levels');
  assert.equal(lv.status, 200);
  assert.equal(lv.data.levels.length, 11);
  assert.ok(lv.data.levels.every((x) => x.lessons >= 1));
  assert.equal((await api('POST', '/writing/free', { text: 'I am a student.' })).status, 401);
  const r = await api('POST', '/auth/register', { name: 'F', email: 'f@test.com', password: 'secret1' });
  const bad = await api('POST', '/writing/free', { text: 'i has a catt' }, r.data.token);
  assert.equal(bad.status, 200);
  assert.ok(bad.data.score < 10 && bad.data.errors.length > 0, JSON.stringify(bad.data));
  const empty = await api('POST', '/writing/free', { text: '   ' }, r.data.token);
  assert.equal(empty.status, 400);
});

test('chống gian lận: gửi điểm giả / sửa điểm từ client đều vô hiệu', async () => {
  const r = await api('POST', '/auth/register', { name: 'C', email: 'cheat@test.com', password: 'secret1' });
  const t = r.data.token;
  // Không có token đề hợp lệ → bị từ chối, điểm không đổi
  const fake = await api('POST', '/lessons/l0-1/listening/submit', { score: 10, token: 'abc', answers: {} }, t);
  assert.equal(fake.status, 400);
  // Gửi kèm "score: 10" cho Reading nhưng không có đáp án đúng → vẫn bị chấm theo đáp án
  const rd = await api('POST', '/lessons/l0-1/reading/submit', { score: 10, answers: {} }, t);
  assert.equal(rd.data.score, 0);
  // Token đề của người khác không dùng được
  const other = await api('POST', '/auth/register', { name: 'O', email: 'other@test.com', password: 'secret1' });
  const ex = await api('GET', '/lessons/l0-1/listening', null, other.data.token);
  const stolen = await api('POST', '/lessons/l0-1/listening/submit', { token: ex.data.token, answers: {} }, t);
  assert.equal(stolen.status, 400);
  // Điểm bài chưa làm vẫn là 0 / bài sau vẫn khóa
  const rm = (await api('GET', '/roadmap', null, t)).data.levels.flatMap((x) => x.lessons);
  assert.equal(rm[0].scores.listening, null);
  assert.equal(rm[1].status, 'locked');
});
