// Tạo đề (không chứa đáp án) và chấm Listening / Reading / Exam.
import { lessons, lessonById } from './content/index.js';
import { shuffle, toScore } from './text.js';
import { gradeChoice, gradeFill } from './grading.js';

const ALL_VI = [...new Set(lessons.flatMap((l) => l.vocab.map((v) => v.vi)))];
const ALL_EN = [...new Set(lessons.flatMap((l) => l.vocab.map((v) => v.en)))];
const ALL_PHRASE_VI = [...new Set(lessons.flatMap((l) => l.phrases.map((p) => p.vi)))];
const ALL_PHRASE_EN = [...new Set(lessons.flatMap((l) => l.phrases.map((p) => p.en)))];

function distractors(correct, local, global, n = 3) {
  const uniq = (arr) => [...new Set(arr)].filter((x) => x !== correct);
  const out = shuffle(uniq(local)).slice(0, n);
  if (out.length < n) {
    for (const g of shuffle(uniq(global))) {
      if (out.length >= n) break;
      if (!out.includes(g)) out.push(g);
    }
  }
  return out;
}

const bankCache = new Map();

/** Ngân hàng câu hỏi nghe (+ câu hỏi từ vựng dùng cho bài kiểm tra tổng hợp) của một bài. */
export function bankOf(lesson) {
  if (bankCache.has(lesson.id)) return bankCache.get(lesson.id);
  const items = [];
  const L = lesson.id;
  lesson.dialogue.questions.forEach((q, i) => items.push({
    id: `${L}|ld|${i}`, group: 'd', audio: lesson.dialogue.lines.map(([who, en]) => ({ who, en })),
    prompt: q.q, correct: q.answer, options: q.options, why: q.why,
  }));
  lesson.phrases.forEach((p, i) => {
    items.push({ id: `${L}|lp|${i}`, group: 'p', key: i, audio: [{ en: p.en }], prompt: 'Nghe câu và chọn nghĩa tiếng Việt đúng.', correct: p.vi, local: lesson.phrases.map((x) => x.vi), global: ALL_PHRASE_VI, why: `Câu "${p.en}" nghĩa là "${p.vi}". Phiên âm: ${p.phon}.` });
    items.push({ id: `${L}|lps|${i}`, group: 'p', key: i, audio: [{ en: p.en }], prompt: 'Nghe và chọn câu tiếng Anh bạn nghe được.', correct: p.en, local: lesson.phrases.map((x) => x.en), global: ALL_PHRASE_EN, why: `Câu bạn nghe là "${p.en}" (${p.phon}) – nghĩa: ${p.vi}.` });
  });
  lesson.vocab.forEach((v, i) => {
    items.push({ id: `${L}|lv|${i}`, group: 'v', key: i, audio: [{ en: v.en }], prompt: 'Nghe và chọn nghĩa tiếng Việt của từ.', correct: v.vi, local: lesson.vocab.map((x) => x.vi), global: ALL_VI, why: `"${v.en}" (${v.phon}) nghĩa là "${v.vi}".` });
    items.push({ id: `${L}|lw|${i}`, group: 'v', key: i, audio: [{ en: v.en }], prompt: 'Nghe và chọn từ tiếng Anh bạn nghe được.', correct: v.en, local: lesson.vocab.map((x) => x.en), global: ALL_EN, why: `Từ bạn nghe là "${v.en}" (${v.phon}) – nghĩa: ${v.vi}.` });
    // Chỉ dùng cho bài kiểm tra tổng hợp (không có âm thanh)
    items.push({ id: `${L}|ev|${i}`, group: 'x', audio: null, prompt: `Từ "${v.en}" có nghĩa là gì?`, correct: v.vi, local: lesson.vocab.map((x) => x.vi), global: ALL_VI, why: `"${v.en}" (${v.phon}) = ${v.vi}.` });
    items.push({ id: `${L}|ew|${i}`, group: 'x', audio: null, prompt: `Từ tiếng Anh nào có nghĩa là "${v.vi}"?`, correct: v.en, local: lesson.vocab.map((x) => x.en), global: ALL_EN, why: `"${v.vi}" trong tiếng Anh là "${v.en}" (${v.phon}).` });
  });
  bankCache.set(lesson.id, items);
  return items;
}

export function findBankItem(id) {
  const lesson = lessonById.get(String(id).split('|')[0]);
  if (!lesson) return null;
  return bankOf(lesson).find((x) => x.id === id) || null;
}

/** Biến một câu hỏi trong ngân hàng thành câu hỏi gửi cho học viên (KHÔNG có đáp án). */
function publicItem(it) {
  const options = it.options ? shuffle(it.options) : shuffle([it.correct, ...distractors(it.correct, it.local, it.global)]);
  return { id: it.id, audio: it.audio, prompt: it.prompt, options };
}

export function pickListening(lesson, total = 10) {
  const bank = bankOf(lesson);
  const picked = [];
  picked.push(...shuffle(bank.filter((x) => x.group === 'd')).slice(0, 3));
  const used = new Set();
  for (const it of shuffle(bank.filter((x) => x.group === 'p'))) {
    if (picked.length >= 3 + 4) break;
    if (used.has(it.key)) continue;
    used.add(it.key); picked.push(it);
  }
  const usedV = new Set();
  for (const it of shuffle(bank.filter((x) => x.group === 'v'))) {
    if (picked.length >= total) break;
    if (usedV.has(it.key)) continue;
    usedV.add(it.key); picked.push(it);
  }
  return shuffle(picked).slice(0, total);
}

export function pickExam(doneLessons, total = 10) {
  const pool = doneLessons.flatMap((l) => bankOf(l));
  const seen = new Set();
  const out = [];
  for (const it of shuffle(pool)) {
    const k = `${it.group}${it.id.split('|').slice(0, 1)}${it.key ?? it.id}`;
    if (seen.has(k)) continue;
    seen.add(k); out.push(it);
    if (out.length >= total) break;
  }
  return out;
}

export const toPublic = (items) => items.map(publicItem);

/** Chấm tập câu hỏi theo danh sách id mà SERVER đã phát ra (thiếu câu trả lời = sai). */
export function gradeBank(ids, answers) {
  const results = ids.map((id) => {
    const it = findBankItem(id);
    const given = answers?.[id];
    const ok = !!it && gradeChoice(given, it.correct);
    return { id, prompt: it?.prompt, audioText: it?.audio?.map((a) => a.en).join(' '), yourAnswer: given ?? null, correct: it?.correct, ok, why: it?.why };
  });
  const okCount = results.filter((r) => r.ok).length;
  return { score: toScore(okCount / Math.max(1, results.length)), results, correctCount: okCount, total: results.length };
}

/* ---------------- Reading ---------------- */

export function buildReading(lesson) {
  const r = lesson.reading;
  return {
    title: r.title, text: r.text, translation: r.vi, glossary: r.glossary,
    questions: r.questions.map((q, i) => ({ id: `r${i}`, type: q.type, q: q.q, options: q.type === 'mcq' ? shuffle(q.options) : undefined })),
  };
}

export function gradeReading(lesson, answers) {
  const results = lesson.reading.questions.map((q, i) => {
    const given = answers?.[`r${i}`];
    const ok = q.type === 'mcq' ? gradeChoice(given, q.answer) : gradeFill(given, q.answers);
    return { id: `r${i}`, q: q.q, type: q.type, yourAnswer: given ?? null, correct: q.type === 'mcq' ? q.answer : q.answers[0], ok, why: q.why };
  });
  const okCount = results.filter((r) => r.ok).length;
  return { score: toScore(okCount / results.length), results, correctCount: okCount, total: results.length };
}

/* ---------------- Writing / Speaking (đề) ---------------- */

export function buildWriting(lesson) {
  return {
    tasks: lesson.writing.map((t, i) => ({
      index: i, kind: t.kind, prompt: t.prompt, hint: t.hint,
      minSentences: t.spec?.minSentences, minWords: t.spec?.minWords,
      checklist: t.spec?.requires?.map((r) => r.msg),
    })),
  };
}

export function buildSpeaking(lesson) {
  return { phrases: lesson.phrases.map((p, i) => ({ index: i, en: p.en, phon: p.phon, vi: p.vi })) };
}
