// Tiện ích xử lý văn bản tiếng Anh: chuẩn hóa, tách từ, so khớp từng từ.

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "we're": 'we are', "they're": 'they are', "that's": 'that is', "what's": 'what is',
  "there's": 'there is', "here's": 'here is', "who's": 'who is', "where's": 'where is',
  "how's": 'how is', "let's": 'let us',
  "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will',
  "it'll": 'it will', "we'll": 'we will', "they'll": 'they will',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "can't": 'can not', cannot: 'can not',
  "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not',
};

const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

export function lower(s) {
  return String(s ?? '').toLowerCase().replace(/[’‘`´]/g, "'");
}

/** Tách thành các từ chữ thường; mở rộng dạng rút gọn (I'm -> i am), số 0-20 -> chữ. */
export function tokens(s) {
  const t = lower(s).replace(/[^a-z0-9'\s]/g, ' ');
  const out = [];
  for (let w of t.split(/\s+/)) {
    w = w.replace(/^'+|'+$/g, '');
    if (!w) continue;
    if (CONTRACTIONS[w]) out.push(...CONTRACTIONS[w].split(' '));
    else if (/^\d+$/.test(w) && Number(w) <= 20) out.push(NUM[Number(w)]);
    else out.push(w);
  }
  return out;
}

export function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** Căn chỉnh hai dãy từ, trả về danh sách thao tác ok/sub/ins(thừa)/del(thiếu). */
export function align(user, exp) {
  const m = user.length, n = exp.length;
  const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) d[i][0] = i;
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const sub = d[i - 1][j - 1] + (user[i - 1] === exp[j - 1] ? 0 : 1);
      d[i][j] = Math.min(sub, d[i - 1][j] + 1, d[i][j - 1] + 1);
    }
  }
  const ops = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (user[i - 1] === exp[j - 1] ? 0 : 1)) {
      ops.push(user[i - 1] === exp[j - 1] ? { type: 'ok', u: user[i - 1], e: exp[j - 1] } : { type: 'sub', u: user[i - 1], e: exp[j - 1] });
      i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      ops.push({ type: 'ins', u: user[i - 1] });
      i--;
    } else {
      ops.push({ type: 'del', e: exp[j - 1] });
      j--;
    }
  }
  return ops.reverse();
}

export const sameWords = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);
export const sameBag = (a, b) => sameWords([...a].sort(), [...b].sort());

/**
 * Điểm: chỉ đạt đúng 10 khi làm đúng 100%. Các trường hợp còn lại tối đa 9.9
 * (làm tròn xuống 1 chữ số thập phân để không bao giờ "làm tròn lên" thành 10).
 */
export function toScore(frac) {
  if (frac >= 1) return 10;
  return Math.max(0, Math.min(9.9, Math.floor(frac * 100 + 1e-9) / 10));
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
