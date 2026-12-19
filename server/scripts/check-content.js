// Kiểm tra nội dung bài học: mọi đáp án mẫu phải tự chấm đúng, đủ dữ liệu, không trùng lựa chọn...
// Chạy: npm run check
import { lessons, LEVELS } from '../src/content/index.js';
import { gradeTranslate, gradeFree, gradeSpeakingPhrase } from '../src/grading.js';
import { bankOf, pickListening } from '../src/exercises.js';

let problems = 0;
const bad = (m) => { problems++; console.log('✗', m); };

const ids = new Set();
for (const l of lessons) {
  if (ids.has(l.id)) bad(`${l.id}: trùng id`);
  ids.add(l.id);
  if (!LEVELS[l.level]) bad(`${l.id}: cấp độ ${l.level} không tồn tại`);
  if (!l.theory?.length) bad(`${l.id}: thiếu phần giải thích (theory)`);
  if (l.vocab.length < 6) bad(`${l.id}: cần ≥ 6 từ vựng (có ${l.vocab.length})`);
  if (l.phrases.length < 4) bad(`${l.id}: cần ≥ 4 câu mẫu (có ${l.phrases.length})`);
  for (const x of [...l.vocab, ...l.phrases]) if (!x.en || !x.vi || !x.phon) bad(`${l.id}: thiếu en/vi/phiên âm ở "${x.en}"`);
  if (l.dialogue.questions.length < 2) bad(`${l.id}: hội thoại cần ≥ 2 câu hỏi`);
  for (const q of l.dialogue.questions) {
    if (new Set(q.options).size !== q.options.length || q.options.length < 3) bad(`${l.id}: câu hỏi hội thoại có lựa chọn trùng/thiếu: ${q.q}`);
    if (!q.why) bad(`${l.id}: thiếu giải thích cho "${q.q}"`);
  }
  if (l.reading.questions.length < 4) bad(`${l.id}: đọc hiểu cần ≥ 4 câu`);
  for (const q of l.reading.questions) {
    if (!q.why) bad(`${l.id}: thiếu giải thích đọc hiểu "${q.q}"`);
    if (q.type === 'mcq' && (new Set(q.options).size !== q.options.length || q.options.length < 3)) bad(`${l.id}: mcq lựa chọn trùng/thiếu: ${q.q}`);
    if (q.type === 'fill' && !q.q.includes('___')) bad(`${l.id}: câu điền từ thiếu "___": ${q.q}`);
  }
  if (l.writing.length < 3) bad(`${l.id}: Writing cần ≥ 3 bài (có ${l.writing.length})`);
  l.writing.forEach((t, i) => {
    if (!t.note) bad(`${l.id} writing#${i}: thiếu giải thích tiếng Việt (note)`);
    if (t.kind === 'free') {
      const r = gradeFree(t.spec.sample, t.spec);
      if (!r.ok) bad(`${l.id} writing#${i}: bài mẫu tự chấm lỗi: ${r.errors.map((e) => e.msg).join(' | ')}`);
    } else {
      for (const a of t.answers) {
        const r = gradeTranslate(a, t);
        if (!r.ok) bad(`${l.id} writing#${i}: đáp án mẫu "${a}" bị chấm lỗi: ${r.errors.map((e) => e.msg).join(' | ')}`);
      }
    }
  });
  for (const p of l.phrases) {
    const r = gradeSpeakingPhrase([p.en], p);
    if (!r.ok) bad(`${l.id}: câu nói "${p.en}" tự chấm không đạt`);
  }
  const bank = bankOf(l);
  for (const it of bank) if (it.options && !it.options.includes(it.correct)) bad(`${it.id}: đáp án không nằm trong lựa chọn`);
  if (pickListening(l).length < 8) bad(`${l.id}: đề Listening quá ít câu`);
}
console.log(problems ? `\n${problems} vấn đề.` : `\n✓ ${lessons.length} bài học hợp lệ (${LEVELS.length} cấp độ).`);
process.exit(problems ? 1 : 0);
