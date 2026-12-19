import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApi } from '../hooks.js';
import { AudioButton, ErrorBox, Page, ScoreBadge, SKILLS, Spinner, Table } from '../ui.jsx';

const mini = 'btn-ghost !px-2.5 !py-1.5 !text-xs';

export default function Lesson() {
  const { id } = useParams();
  const { data: l, error, loading } = useApi(`/lessons/${id}`);
  const [showVi, setShowVi] = useState(false);
  if (loading) return <Page><Spinner /></Page>;
  if (error) return <Page><ErrorBox error={error} back="/roadmap" /></Page>;

  const missing = SKILLS.filter((s) => (l.scores[s.key] ?? 0) < 10);
  const done = missing.length === 0;

  return (
    <Page className="space-y-6">
      <div>
        <Link to="/roadmap" className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">← Lộ trình</Link>
        <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-brand-600">Level {l.level} • {l.levelTitle}</div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{l.title}</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-300">{l.summary}</p>
      </div>

      {/* 4 kỹ năng */}
      <section aria-labelledby="skills-h">
        <h2 id="skills-h" className="mb-3 text-lg font-extrabold">Luyện 4 kỹ năng</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => {
            const sc = l.scores[s.key];
            const ok = sc !== null && sc >= 10;
            return (
              <Link key={s.key} to={`/lesson/${l.id}/${s.key}`} className={`card block transition hover:-translate-y-0.5 hover:shadow-soft ${ok ? '!border-emerald-300' : ''}`}>
                <div className="flex items-center justify-between"><span className="text-3xl">{s.icon}</span><ScoreBadge score={sc} /></div>
                <h3 className="mt-2 font-bold">{s.label} – {s.vi}</h3>
                <p className="text-xs text-slate-500">{l.attempts[s.key] ? `Đã làm ${l.attempts[s.key]} lần` : 'Chưa làm'}</p>
                <p className={`mt-2 text-sm font-semibold ${ok ? 'text-emerald-600' : 'text-brand-700 dark:text-brand-300'}`}>{ok ? 'Đã đạt 10/10 ✓ (làm lại nếu muốn)' : 'Luyện ngay →'}</p>
              </Link>
            );
          })}
        </div>
        <div className={`mt-4 rounded-2xl border-2 p-4 ${done ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/10' : 'border-amber-300 bg-amber-50 dark:bg-amber-900/10'}`}>
          {done ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-emerald-700 dark:text-emerald-300">🔓 Cả 4 kỹ năng đạt 10/10. {l.next ? 'Bài tiếp theo đã được mở khóa!' : 'Bạn đã hoàn thành bài cuối cùng!'}</p>
              {l.next && <Link className="btn-primary" to={`/lesson/${l.next.id}`}>Bài tiếp theo: {l.next.title} →</Link>}
            </div>
          ) : (
            <p className="font-semibold text-amber-800 dark:text-amber-200">
              🔒 Bài tiếp theo{l.next ? ` ("${l.next.title}")` : ''} đang bị khóa. Còn thiếu 10/10 ở: {missing.map((m) => `${m.label} (${l.scores[m.key] ?? 0}/10)`).join(', ')}.
            </p>
          )}
        </div>
      </section>

      {/* Giải thích */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold">1. Kiến thức cần nhớ</h2>
        {l.theory.map((t, i) => (
          <div key={i} className="card space-y-3">
            {t.h && <h3 className="font-bold text-brand-800 dark:text-brand-200">{t.h}</h3>}
            {t.p && <p className="whitespace-pre-line leading-relaxed">{t.p}</p>}
            {t.rows && <Table rows={t.rows} />}
          </div>
        ))}
      </section>

      {/* Từ vựng */}
      <section>
        <h2 className="mb-3 text-lg font-extrabold">2. Từ vựng</h2>
        <div className="card overflow-x-auto !p-0">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-ink-600">
            <thead className="bg-slate-50 dark:bg-ink-700"><tr><th className="th">Nghe</th><th className="th">Tiếng Anh</th><th className="th">Phiên âm (đọc như)</th><th className="th">Nghĩa</th></tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-ink-700">
              {l.vocab.map((v) => (
                <tr key={v.en}>
                  <td className="td"><AudioButton lines={v.en} label="" slow={false} className={mini} /></td>
                  <td className="td font-bold">{v.en}</td>
                  <td className="td text-brand-700 dark:text-brand-300">{v.phon}</td>
                  <td className="td">{v.vi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Câu mẫu */}
      <section>
        <h2 className="mb-3 text-lg font-extrabold">3. Mẫu câu</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {l.phrases.map((p) => (
            <div key={p.en} className="card flex items-start gap-3">
              <AudioButton lines={p.en} label="" slow className={mini} />
              <div>
                <div className="text-lg font-bold">{p.en}</div>
                <div className="text-sm font-medium text-brand-700 dark:text-brand-300">{p.phon}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">{p.vi}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hội thoại */}
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">4. Hội thoại</h2>
          <div className="flex gap-2">
            <AudioButton lines={l.dialogue.lines.map(([who, en]) => ({ who, en }))} label="Nghe cả hội thoại" slow={false} />
            <button className="btn-ghost" onClick={() => setShowVi((v) => !v)}>{showVi ? 'Ẩn' : 'Xem'} bản dịch</button>
          </div>
        </div>
        <div className="card space-y-2">
          {l.dialogue.lines.map(([who, en], i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-20 shrink-0 text-sm font-bold text-brand-700 dark:text-brand-300">{who}</span>
              <span>{en}</span>
            </div>
          ))}
          {showVi && <p className="mt-3 whitespace-pre-line rounded-lg bg-brand-50 p-3 text-sm dark:bg-brand-900/30">{l.dialogue.vi}</p>}
        </div>
      </section>

      <div className="flex flex-wrap justify-between gap-2">
        {l.prev ? <Link to={`/lesson/${l.prev.id}`} className="btn-ghost">← {l.prev.title}</Link> : <span />}
        {l.next && (l.next.locked
          ? <span className="btn-ghost cursor-not-allowed opacity-60">🔒 {l.next.title}</span>
          : <Link to={`/lesson/${l.next.id}`} className="btn-soft">{l.next.title} →</Link>)}
      </div>
    </Page>
  );
}
