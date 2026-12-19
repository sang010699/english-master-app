import { LEVELS } from './helpers.js';
import a from './levels0-2.js';
import b from './levels3-5.js';
import c from './levels6-8.js';
import d from './levels9-10.js';

export { LEVELS };
export const lessons = [...a, ...b, ...c, ...d].map((l, i) => ({ ...l, order: i }));
export const lessonById = new Map(lessons.map((l) => [l.id, l]));
export const SKILLS = ['listening', 'speaking', 'reading', 'writing'];

// Bản đồ từ → phiên âm (dùng để gợi ý khi nói sai).
export const wordPhon = {};
for (const l of lessons) {
  for (const v of l.vocab) if (!/\s/.test(v.en)) wordPhon[v.en.toLowerCase()] = v.phon;
}

// Từ của bài học luôn được coi là đúng chính tả khi chấm Writing.
export function knownWordsOf(lesson) {
  const s = new Set();
  for (const l of lessons.filter((x) => x.order <= lesson.order)) {
    for (const v of l.vocab) v.en.toLowerCase().split(/\s+/).forEach((w) => s.add(w));
  }
  return s;
}
