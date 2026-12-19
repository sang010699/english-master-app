// Text-to-Speech (đọc to) và Speech Recognition (nhận diện giọng nói) bằng Web Speech API của trình duyệt.
// - TTS: hoạt động trên Chrome, Edge, Safari, Firefox (giọng đọc tùy thiết bị).
// - Nhận diện giọng nói: cần Chrome hoặc Edge (có Internet). Firefox chưa hỗ trợ.

export const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const sttSupported = !!SR;

let voicesCache = [];
function loadVoices() {
  if (!ttsSupported) return [];
  voicesCache = window.speechSynthesis.getVoices();
  return voicesCache;
}
if (ttsSupported) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function englishVoices() {
  const v = voicesCache.length ? voicesCache : loadVoices();
  const en = v.filter((x) => /^en[-_]/i.test(x.lang));
  const us = en.filter((x) => /en[-_]US/i.test(x.lang));
  return us.length ? us : en;
}

let token = 0;

export function stopSpeaking() {
  token++;
  if (ttsSupported) window.speechSynthesis.cancel();
}

/** Đọc lần lượt các dòng [{who?, en}]. Trả về Promise khi đọc xong (hoặc bị dừng). */
export function speak(lines, { rate = 0.9 } = {}) {
  if (!ttsSupported) return Promise.reject(new Error('Trình duyệt không hỗ trợ đọc giọng nói.'));
  stopSpeaking();
  const my = token;
  const arr = typeof lines === 'string' ? [{ en: lines }] : lines;
  const voices = englishVoices();
  const whoVoice = new Map();
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (my !== token || i >= arr.length) return resolve();
      const line = arr[i++];
      const u = new SpeechSynthesisUtterance(line.en);
      u.lang = 'en-US';
      u.rate = rate;
      if (voices.length) {
        const key = line.who || '_';
        if (!whoVoice.has(key)) whoVoice.set(key, voices[whoVoice.size % voices.length]);
        u.voice = whoVoice.get(key);
      }
      if (line.who && whoVoice.size > 1 && voices.length < 2) u.pitch = 1.3; // phân biệt hai người nói khi chỉ có một giọng
      u.onend = () => setTimeout(next, 250);
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    };
    next();
  });
}

/** Bật micro, trả về { promise, stop }. promise → mảng các kết quả nhận diện (tốt nhất trước). */
export function listen({ lang = 'en-US', maxAlternatives = 5 } = {}) {
  if (!SR) return { promise: Promise.reject(new Error('NOT_SUPPORTED')), stop() {} };
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = maxAlternatives;
  rec.continuous = false;
  let finished = false;
  const promise = new Promise((resolve, reject) => {
    rec.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      const alts = [];
      for (let i = 0; i < res.length; i++) alts.push(res[i].transcript);
      finished = true;
      resolve(alts);
    };
    rec.onerror = (e) => { finished = true; reject(new Error(e.error || 'error')); };
    rec.onend = () => { if (!finished) reject(new Error('no-speech')); };
    try { rec.start(); } catch (err) { reject(err); }
  });
  return { promise, stop: () => { try { rec.stop(); } catch { /* ignore */ } } };
}

export const micErrorText = (code) => ({
  'not-allowed': 'Trình duyệt chưa được cấp quyền dùng micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ và cho phép micro.',
  'service-not-allowed': 'Dịch vụ nhận diện giọng nói bị chặn. Hãy dùng Chrome hoặc Edge.',
  'no-speech': 'Không nghe thấy giọng nói. Hãy nói to và rõ hơn rồi thử lại.',
  'audio-capture': 'Không tìm thấy micro. Hãy kiểm tra thiết bị.',
  network: 'Nhận diện giọng nói cần Internet. Hãy kiểm tra kết nối.',
  aborted: 'Đã dừng ghi âm.',
}[code] || 'Không nhận diện được giọng nói. Hãy thử lại.');
