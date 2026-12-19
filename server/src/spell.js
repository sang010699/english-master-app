// Kiểm tra chính tả + một số quy tắc ngữ pháp cơ bản (dựa trên luật, KHÔNG phải AI).
import { createRequire } from 'node:module';
import { lev } from './text.js';

const require = createRequire(import.meta.url);
const WORDS = require('an-array-of-english-words');
const DICT = new Set(WORDS);
const BY_FIRST = new Map();
for (const w of WORDS) {
  const k = w[0];
  if (!BY_FIRST.has(k)) BY_FIRST.set(k, []);
  BY_FIRST.get(k).push(w);
}

// Tên riêng thường gặp trong bài học (được coi là đúng chính tả).
const NAMES = new Set(['hanoi', 'vietnam', 'saigon', 'hue', 'da', 'nang', 'lat', 'dalat', 'ho', 'chi', 'minh',
  'lan', 'mai', 'nam', 'tom', 'anna', 'linh', 'hoa', 'minh', 'tuan', 'huy', 'nga', 'binh', 'hung', 'long', 'trang',
  'thu', 'ben', 'lisa', 'john', 'mary', 'anh', 'ha', 'khanh', 'phuong', 'thao', 'duc', 'son', 'vy', 'an']);

const IRREGULAR_WRONG = {
  goed: 'went', eated: 'ate', buyed: 'bought', maked: 'made', haved: 'had', seed: 'saw', taked: 'took',
  comed: 'came', writed: 'wrote', drinked: 'drank', runned: 'ran', getted: 'got', speaked: 'spoke',
  swimmed: 'swam', gived: 'gave', thinked: 'thought', teached: 'taught', bringed: 'brought',
};

export function isKnown(word, extra) {
  const w = word.toLowerCase().replace(/'s$/, '');
  return DICT.has(w) || NAMES.has(w) || (extra && extra.has(w)) || /^\d+(st|nd|rd|th)?$/.test(w);
}

export function suggest(word) {
  const w = word.toLowerCase();
  const pool = BY_FIRST.get(w[0]) || WORDS;
  let best = null, bestD = 3;
  for (const c of pool) {
    if (Math.abs(c.length - w.length) > 2) continue;
    const d = lev(w, c);
    if (d < bestD || (d === bestD && best && Math.abs(c.length - w.length) < Math.abs(best.length - w.length))) {
      best = c; bestD = d;
      if (d === 1 && c.length === w.length) break;
    }
  }
  return best;
}

const VOWEL_SOUND_EXCEPT = /^(university|uniform|unit|useful|usual|one|once|european|user|union|unique|uk|us)$/i;
const SILENT_H = /^(hour|honest|honor|honour|heir)$/i;

const RULES = [
  { re: /(^|\s)i(\s|$|')/, test: (t) => /(^|[\s("])i(?=[\s,.!?']|$)/.test(t), msg: 'Đại từ "I" (tôi) luôn phải viết hoa.' },
  { re: /\b(he|she|it)\s+(have|do|go|like|play|work|live|eat|want|need|study|watch|read|drink|get|make|take|come|wake)\b/i,
    msg: (m) => `Với "${m[1]}" (ngôi thứ 3 số ít) ở thì hiện tại đơn, động từ phải thêm -s/-es: "${m[1]} ${thirdPerson(m[2])}".` },
  { re: /\b(i|you|we|they)\s+(has|does|goes|likes|plays|works|lives|eats|wants|needs|studies|watches|reads|drinks)\b/i,
    msg: (m) => `Với "${m[1]}" động từ không thêm -s/-es: dùng "${m[1]} ${base(m[2])}".` },
  { re: /\bi\s+(is|are)\b/i, msg: 'Với "I" dùng "am": I am ...' },
  { re: /\b(he|she|it)\s+(am|are)\b/i, msg: (m) => `Với "${m[1]}" dùng "is": ${m[1]} is ...` },
  { re: /\b(you|we|they)\s+(am|is)\b/i, msg: (m) => `Với "${m[1]}" dùng "are": ${m[1]} are ...` },
  { re: /\b(do|does|did)\s+(not\s+)?\w+(ed)\b/i, test: (t) => /\bdid\s+(not\s+)?(\w+ed)\b/i.test(t),
    msg: 'Sau "did" / "did not" dùng động từ nguyên mẫu (không chia quá khứ): did not go, did you see...' },
  { re: /\b(does|doesn't)\s+(not\s+)?(\w+)s\b/i, test: (t) => /\b(does|doesn't)\s+(not\s+)?(likes|goes|plays|works|eats|drinks|watches|studies|has)\b/i.test(t),
    msg: 'Sau "does / does not" dùng động từ nguyên mẫu, không thêm -s: She does not like...' },
  { re: /\bwill\s+(goes|went|going|eats|ate|plays|played|has|had|is|was|are|were|am|likes|works)\b/i,
    msg: 'Sau "will" dùng động từ nguyên mẫu: will go, will be, will have...' },
  { re: /\b(am|is|are)\s+(go|eat|play|read|write|cook|sleep|run|watch|listen|study|work|drink)\b/i,
    msg: 'Thì hiện tại tiếp diễn: am/is/are + V-ing (ví dụ: is reading, are playing).' },
  { re: /\b(yesterday|last\s+(night|week|month|year|sunday|monday|saturday))\b.*\b(go|eat|see|buy|have|make|play|watch|visit)\b/i,
    test: (t) => /\b(yesterday|last\s+(night|week|month|year))\b[^.!?]*\b(I|we|they|he|she)\s+(go|eat|see|buy|have|make)\b/i.test(t),
    msg: 'Có "yesterday/last ..." nên động từ phải ở quá khứ: went, ate, saw, bought, had, made...' },
];

function thirdPerson(v) {
  if (v === 'have') return 'has';
  if (v === 'do') return 'does';
  if (v === 'go') return 'goes';
  if (v === 'study') return 'studies';
  if (/(ch|sh|s|x|z)$/.test(v)) return v + 'es';
  return v + 's';
}
function base(v) {
  if (v === 'has') return 'have';
  if (v === 'does') return 'do';
  if (v === 'goes') return 'go';
  if (v === 'studies') return 'study';
  if (v === 'watches') return 'watch';
  return v.replace(/s$/, '');
}

export function grammarIssues(text) {
  const out = [];
  const t = text.replace(/[’‘]/g, "'");
  for (const r of RULES) {
    const m = t.match(r.re);
    if (m && (!r.test || r.test(t))) out.push({ type: 'grammar', msg: typeof r.msg === 'function' ? r.msg(m) : r.msg });
  }
  for (const m of t.matchAll(/\ba\s+([a-z]+)/gi)) {
    const w = m[1];
    if (/^[aeiou]/i.test(w) && !VOWEL_SOUND_EXCEPT.test(w)) out.push({ type: 'grammar', msg: `Dùng "an" thay vì "a" trước từ bắt đầu bằng nguyên âm: "an ${w}".` });
    else if (SILENT_H.test(w)) out.push({ type: 'grammar', msg: `Từ "${w}" bắt đầu bằng âm nguyên âm (h câm): dùng "an ${w}".` });
  }
  for (const m of t.matchAll(/\ban\s+([a-z]+)/gi)) {
    const w = m[1];
    if (/^[^aeiou\W]/i.test(w) && !SILENT_H.test(w)) out.push({ type: 'grammar', msg: `Dùng "a" thay vì "an" trước từ bắt đầu bằng phụ âm: "a ${w}".` });
    else if (VOWEL_SOUND_EXCEPT.test(w)) out.push({ type: 'grammar', msg: `"${w}" bắt đầu bằng âm phụ âm /j/ hoặc /w/: dùng "a ${w}".` });
  }
  return out;
}

export function spellingIssues(text, extraKnown) {
  const issues = [];
  const seen = new Set();
  const sentences = text.split(/(?<=[.!?])\s+/);
  for (const s of sentences) {
    const words = s.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g) || [];
    words.forEach((w, idx) => {
      const lw = w.toLowerCase().replace(/’/g, "'");
      if (seen.has(lw)) return;
      if (IRREGULAR_WRONG[lw]) {
        seen.add(lw);
        issues.push({ type: 'spelling', msg: `"${w}" không đúng: đây là động từ bất quy tắc, dạng quá khứ đúng là "${IRREGULAR_WRONG[lw]}".` });
        return;
      }
      // Rút gọn: kiểm tra từng phần
      const parts = lw.includes("'") ? lw.split("'") : [lw];
      const unknown = parts.every((p) => p === '' || ['s', 't', 'm', 're', 've', 'll', 'd'].includes(p)) ? false : parts.some((p) => p && !isKnown(p, extraKnown));
      if (!unknown) return;
      // Tên riêng viết hoa giữa câu
      if (idx > 0 && /^[A-Z]/.test(w)) return;
      seen.add(lw);
      const sug = suggest(lw.replace(/'/g, ''));
      issues.push({ type: 'spelling', msg: sug ? `Sai chính tả: "${w}" → có thể là "${sug}".` : `Không tìm thấy từ "${w}" trong từ điển, hãy kiểm tra lại chính tả.` });
    });
  }
  return issues;
}
