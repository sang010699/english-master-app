// Chấm điểm 4 kỹ năng – TẤT CẢ chạy ở phía server.
import { tokens, lower, lev, align, sameWords, sameBag, toScore } from './text.js';
import { grammarIssues, spellingIssues } from './spell.js';

/* ---------------- Trắc nghiệm / điền từ (Listening, Reading, Exam) ---------------- */

export function gradeChoice(given, correct) {
  return typeof given === 'string' && given.trim() === String(correct).trim();
}

export function gradeFill(given, accepted) {
  const g = tokens(given || '').join(' ');
  return !!g && accepted.some((a) => tokens(a).join(' ') === g);
}

/* ---------------- Writing ---------------- */

const BE = ['am', 'is', 'are'];
function substitutionHint(u, e) {
  if (BE.includes(u) && BE.includes(e)) return `Chia sai động từ to be: dùng "${e}" thay vì "${u}" (I → am; he/she/it → is; you/we/they → are).`;
  if (['do', 'does'].includes(u) && ['do', 'does'].includes(e)) return `Trợ động từ: dùng "${e}" thay vì "${u}" (he/she/it → does; I/you/we/they → do).`;
  if (['has', 'have'].includes(u) && ['has', 'have'].includes(e)) return `Dùng "${e}" thay vì "${u}" (he/she/it → has; các ngôi còn lại → have).`;
  if (['was', 'were'].includes(u) && ['was', 'were'].includes(e)) return `Dùng "${e}" thay vì "${u}" (I/he/she/it → was; you/we/they → were).`;
  if (['a', 'an'].includes(u) && ['a', 'an'].includes(e)) return `Dùng "${e}" thay vì "${u}" (an đứng trước nguyên âm a, e, i, o, u).`;
  if (e === u + 's' || e === u + 'es') return `Thiếu -s/-es sau động từ: "${u}" → "${e}" (ngôi thứ 3 số ít, thì hiện tại đơn).`;
  if (u === e + 's' || u === e + 'es') return `Không thêm -s/-es ở đây: "${u}" → "${e}".`;
  if (e.endsWith('ing') && (u === e.slice(0, -3) || u === e.slice(0, -3) + 'e')) return `Thiếu đuôi -ing: "${u}" → "${e}" (thì hiện tại tiếp diễn: be + V-ing).`;
  if (e.endsWith('ed') && (u + 'ed' === e || u + 'd' === e)) return `Thiếu đuôi -ed: "${u}" → "${e}" (quá khứ đơn của động từ có quy tắc).`;
  if (lev(u, e) <= Math.max(1, Math.floor(e.length / 3))) return `Sai chính tả: "${u}" → "${e}".`;
  return `Sai từ: "${u}" → cần dùng "${e}".`;
}

function formatErrors(raw, ans) {
  const errs = [];
  const r = raw.trim();
  const isWord = !/\s/.test(ans.trim());
  if (isWord) return errs;
  if (/^[a-z]/.test(r) && /^[A-Z]/.test(ans)) errs.push({ type: 'format', msg: 'Chữ cái đầu câu phải viết hoa.' });
  const endE = ans.trim().slice(-1);
  const endR = r.slice(-1);
  if (/[.!?]/.test(endE)) {
    if (!/[.!?]/.test(endR)) errs.push({ type: 'format', msg: `Thiếu dấu câu cuối câu: cần kết thúc bằng "${endE}".` });
    else if (endE === '?' && endR !== '?') errs.push({ type: 'format', msg: 'Đây là câu hỏi nên phải kết thúc bằng dấu "?".' });
    else if (endE !== '?' && endR === '?') errs.push({ type: 'format', msg: 'Đây không phải câu hỏi nên không dùng dấu "?".' });
  }
  if (/(^|[\s,])i(?=[\s,.!?']|$)/.test(r)) errs.push({ type: 'format', msg: 'Đại từ "I" luôn viết hoa.' });
  // Tên riêng
  const rw = r.split(/\s+/).map((w) => w.replace(/[^A-Za-z'’.-]/g, ''));
  const aw = ans.trim().split(/\s+/).map((w) => w.replace(/[^A-Za-z'’.-]/g, ''));
  if (rw.length === aw.length) {
    aw.forEach((w, i) => {
      if (i > 0 && /^[A-Z]/.test(w) && w !== 'I' && /^[a-z]/.test(rw[i])) errs.push({ type: 'format', msg: `Tên riêng "${w}" phải viết hoa chữ cái đầu.` });
    });
  }
  return errs;
}

function evaluateAgainst(raw, ans) {
  const u = tokens(raw), e = tokens(ans);
  const errors = [];
  if (sameWords(u, e)) {
    errors.push(...formatErrors(raw, ans));
  } else if (sameBag(u, e)) {
    errors.push({ type: 'order', msg: `Sai thứ tự từ. Hãy sắp xếp lại theo đúng trật tự câu tiếng Anh: "${ans}".` });
  } else {
    for (const op of align(u, e)) {
      if (op.type === 'sub') errors.push({ type: 'word', msg: substitutionHint(op.u, op.e) });
      else if (op.type === 'ins') errors.push({ type: 'extra', msg: `Thừa từ "${op.u}".` });
      else if (op.type === 'del') errors.push({ type: 'missing', msg: `Thiếu từ "${op.e}".` });
    }
    errors.push(...formatErrors(raw, ans).filter((x) => x.type === 'format'));
  }
  return errors;
}

const frac = (errors) => (errors === 0 ? 1 : Math.max(0, 1 - 0.34 * errors));

export function gradeTranslate(raw, task) {
  const text = String(raw || '').trim();
  const correct = task.answers[0];
  if (!text) return { frac: 0, errors: [{ type: 'missing', msg: 'Bạn chưa viết gì.' }], correct, ok: false };
  let best = null;
  for (const ans of task.answers) {
    const errs = evaluateAgainst(text, ans);
    if (!best || errs.length < best.errs.length) best = { errs, ans };
    if (!errs.length) break;
  }
  const f = frac(best.errs.length);
  return {
    frac: f, ok: best.errs.length === 0,
    errors: best.errs.slice(0, 6),
    correct: best.ans,
    explain: best.errs.length ? task.note : undefined,
  };
}

export function gradeFree(raw, spec, extraKnown) {
  const text = String(raw || '').trim();
  const errors = [];
  if (!text) return { frac: 0, errors: [{ type: 'missing', msg: 'Bạn chưa viết gì.' }], correct: spec.sample, ok: false };
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const wordCount = (text.match(/[A-Za-z']+/g) || []).length;
  if (sentences.length < spec.minSentences) errors.push({ type: 'length', msg: `Cần ít nhất ${spec.minSentences} câu (bạn viết ${sentences.length} câu).` });
  if (wordCount < spec.minWords) errors.push({ type: 'length', msg: `Cần ít nhất ${spec.minWords} từ (bạn viết ${wordCount} từ).` });
  for (const s of sentences) {
    if (/^[a-z]/.test(s)) { errors.push({ type: 'format', msg: `Câu "${s.slice(0, 30)}…" phải viết hoa chữ cái đầu.` }); break; }
  }
  if (!/[.!?]$/.test(text)) errors.push({ type: 'format', msg: 'Câu cuối chưa có dấu chấm câu (. ! ?).' });
  errors.push(...spellingIssues(text, extraKnown));
  errors.push(...grammarIssues(text));
  const lt = lower(text);
  for (const r of spec.requires || []) {
    if (!new RegExp(r.re, 'i').test(lt)) errors.push({ type: 'requirement', msg: r.msg });
  }
  const f = errors.length ? Math.max(0, 0.9 - 0.2 * errors.length) : 1; // có lỗi thì tối đa 0.9
  return { frac: f, ok: errors.length === 0, errors: errors.slice(0, 8), correct: spec.sample };
}

export function gradeWriting(lesson, answers, extraKnown) {
  const results = lesson.writing.map((task, i) => {
    const given = answers?.[i] ?? '';
    const r = task.kind === 'free' ? gradeFree(given, task.spec, extraKnown) : gradeTranslate(given, task);
    return { index: i, prompt: task.prompt, yourAnswer: String(given).slice(0, 1000), ...r, explain: r.ok ? undefined : task.note };
  });
  const total = results.reduce((s, r) => s + r.frac, 0) / results.length;
  return { score: toScore(total), results };
}

/* ---------------- Speaking ---------------- */

/**
 * transcripts: mảng các kết quả nhận diện (alternatives) cho 1 câu.
 * Chọn phương án giống câu mẫu nhất. Đạt khi KHÔNG sai/thiếu/thừa từ nào.
 */
export function gradeSpeakingPhrase(alts, phrase, wordPhon = {}) {
  const exp = tokens(phrase.en);
  const list = (Array.isArray(alts) ? alts : [alts]).map((a) => String(a || '').slice(0, 300)).filter(Boolean);
  if (!list.length) return { ok: false, accuracy: 0, heard: '', errors: [{ type: 'missing', msg: 'Chưa nhận được giọng nói. Hãy bấm micro và nói lại.' }], tips: [] };
  let best = null;
  for (const a of list) {
    const ops = align(tokens(a), exp);
    const bad = ops.filter((o) => o.type !== 'ok').length;
    if (!best || bad < best.bad) best = { a, ops, bad };
  }
  const okCount = best.ops.filter((o) => o.type === 'ok').length;
  const accuracy = Math.round((okCount / Math.max(exp.length, best.ops.filter((o) => o.type !== 'ins').length)) * 100);
  const errors = [], tips = [];
  const ph = (w) => (wordPhon[w] ? ` (đọc là "${wordPhon[w]}")` : '');
  for (const op of best.ops) {
    if (op.type === 'sub') {
      errors.push({ type: 'pronunciation', word: op.e, msg: `Bạn nói "${op.u}" thay vì "${op.e}"${ph(op.e)}.` });
      tips.push(`Luyện từ "${op.e}"${ph(op.e)}: nghe mẫu rồi đọc chậm từng âm.`);
    } else if (op.type === 'del') {
      errors.push({ type: 'missing', word: op.e, msg: `Bạn bỏ sót từ "${op.e}"${ph(op.e)}.` });
      tips.push(`Đừng bỏ từ "${op.e}"; đọc chậm lại và đủ từng từ.`);
    } else if (op.type === 'ins') {
      errors.push({ type: 'extra', word: op.u, msg: `Bạn nói thừa từ "${op.u}".` });
    }
  }
  return { ok: errors.length === 0, accuracy, heard: best.a, errors, tips: [...new Set(tips)].slice(0, 4) };
}

export function gradeSpeaking(lesson, submissions, wordPhon) {
  const results = lesson.phrases.map((p, i) => {
    const r = gradeSpeakingPhrase(submissions?.[i], p, wordPhon);
    return { index: i, en: p.en, phon: p.phon, vi: p.vi, ...r };
  });
  const passed = results.filter((r) => r.ok).length;
  return { score: toScore(passed / results.length), results };
}
