import { Link } from 'react-router-dom';
import { AudioButton, ErrorBox, Page, SKILLS, Spinner } from '../ui.jsx';

/** Khung chung cho 4 trang luyện kỹ năng. */
export function SkillShell({ id, skill, intro, state, children }) {
  const meta = SKILLS.find((s) => s.key === skill);
  return (
    <Page>
      <Link to={`/lesson/${id}`} className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">← Về bài học</Link>
      <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{meta.icon} {meta.label} <span className="text-slate-400">– {meta.vi}</span></h1>
      <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">{intro}</p>
      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm text-brand-800 dark:border-brand-900 dark:bg-brand-900/30 dark:text-brand-100">
        🔑 Cần đạt <b>10/10</b> kỹ năng này (cùng 3 kỹ năng còn lại) để mở bài tiếp theo. Bạn được làm lại không giới hạn – điểm cao nhất được giữ lại.
      </div>
      <div className="mt-5">
        {state?.loading ? <Spinner /> : state?.error ? <ErrorBox error={state.error} back={`/lesson/${id}`} /> : children}
      </div>
    </Page>
  );
}

/** Một câu trắc nghiệm. */
export function ChoiceQuestion({ q, n, value, onChange, disabled }) {
  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{n}</span>
        <div className="min-w-0 flex-1 space-y-3">
          {q.audio && <AudioButton lines={q.audio} label="Nghe (nghe lại thoải mái)" />}
          <p className="font-semibold">{q.prompt}</p>
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
            {q.options.map((o) => {
              const on = value === o;
              return (
                <button
                  key={o} type="button" role="radio" aria-checked={on} disabled={disabled} onClick={() => onChange(o)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition ${on ? 'border-brand-500 bg-brand-50 text-brand-800 ring-2 ring-brand-200 dark:bg-brand-900/40 dark:text-brand-100 dark:ring-brand-800' : 'border-slate-200 hover:bg-slate-50 dark:border-ink-600 dark:hover:bg-ink-700'} disabled:opacity-60`}
                >{o}</button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Dòng xem lại sau khi nộp: đúng/sai + giải thích. */
export function ReviewItem({ r, n, label }) {
  return (
    <div className={`card border-l-4 ${r.ok ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${r.ok ? 'bg-emerald-500' : 'bg-red-500'}`}>{r.ok ? '✓' : n}</span>
        <div className="min-w-0 flex-1 space-y-1.5 text-sm">
          <p className="font-semibold">{label || r.prompt || r.q}</p>
          {r.audioText && <AudioButton lines={r.audioText} label="Nghe lại" slow={false} className="btn-ghost !px-3 !py-1.5 !text-xs" />}
          <p>Bạn chọn: <b className={r.ok ? 'text-emerald-600' : 'text-red-600'}>{r.yourAnswer || '(chưa trả lời)'}</b></p>
          {!r.ok && <p>Đáp án đúng: <b className="text-emerald-600">{r.correct}</b></p>}
          {!r.ok && r.why && <p className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900 dark:bg-amber-900/20 dark:text-amber-100">💡 {r.why}</p>}
        </div>
      </div>
    </div>
  );
}

export const SubmitBar = ({ done, total, onSubmit, busy, label = 'Nộp bài & chấm điểm' }) => (
  <div className="sticky bottom-3 z-10 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-soft backdrop-blur dark:border-ink-600 dark:bg-ink-800/95">
    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Đã làm {done}/{total} câu</span>
    <button className="btn-primary" disabled={busy || done < total} onClick={onSubmit}>{busy ? 'Đang chấm…' : label}</button>
  </div>
);
