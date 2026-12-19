// Hàm tạo dữ liệu bài học gọn gàng.
export const vw = (en, phon, vi) => ({ en, phon, vi });
export const ph = (en, phon, vi) => ({ en, phon, vi });
/** Trắc nghiệm: đáp án ĐÚNG luôn ở vị trí đầu tiên trong mảng, server sẽ xáo trộn khi gửi cho học viên. */
export const mcq = (q, opts, why) => ({ type: 'mcq', q, answer: opts[0], options: opts, why });
export const fill = (q, accepted, why) => ({ type: 'fill', q, answers: accepted, why });
/** Viết: dịch câu / từ. */
export const ws = (prompt, answers, note, hint) => ({ kind: 'sentence', prompt, answers, note, hint });
export const ww = (prompt, answers, note, hint) => ({ kind: 'word', prompt, answers, note, hint });
export const wf = (prompt, spec, note, hint) => ({ kind: 'free', prompt, spec, note, hint });

export function lesson(o) {
  return {
    id: o.id,
    level: o.level,
    title: o.title,
    summary: o.summary,
    theory: o.theory,
    vocab: o.vocab,
    phrases: o.phrases,
    dialogue: {
      lines: o.dialogue.lines,
      vi: o.dialogue.vi,
      questions: o.dialogue.qs.map((x) => ({ q: x.q, answer: x.options[0], options: x.options, why: x.why })),
    },
    reading: { title: o.reading.title, text: o.reading.text, vi: o.reading.vi, glossary: o.reading.gloss, questions: o.reading.qs },
    writing: o.writing,
  };
}
export const dq = (q, options, why) => ({ q, options, why });

export const LEVELS = [
  { level: 0, title: 'Bảng chữ cái và phát âm', desc: 'Làm quen 26 chữ cái và các âm cơ bản.' },
  { level: 1, title: 'Từ vựng cơ bản', desc: 'Chào hỏi, số đếm, gia đình, màu sắc.' },
  { level: 2, title: 'Đại từ nhân xưng và động từ To Be', desc: 'I, you, he, she... và am/is/are.' },
  { level: 3, title: 'Câu khẳng định, phủ định và nghi vấn', desc: 'Ba kiểu câu nền tảng với động từ To Be.' },
  { level: 4, title: 'Thì hiện tại đơn', desc: 'Thói quen và sự thật hằng ngày.' },
  { level: 5, title: 'Thì hiện tại tiếp diễn', desc: 'Hành động đang diễn ra ngay lúc nói.' },
  { level: 6, title: 'Thì quá khứ đơn', desc: 'Kể chuyện đã xảy ra: was/were, -ed, bất quy tắc.' },
  { level: 7, title: 'Thì tương lai đơn', desc: 'Dự đoán và kế hoạch với will.' },
  { level: 8, title: 'Giao tiếp hằng ngày', desc: 'Mua sắm, nhà hàng, hỏi đường, giờ giấc.' },
  { level: 9, title: 'Đọc và viết đoạn văn', desc: 'Viết đoạn văn ngắn có mở – thân – kết.' },
  { level: 10, title: 'Giao tiếp nâng cao', desc: 'Nêu ý kiến, gọi điện, hẹn gặp.' },
];
