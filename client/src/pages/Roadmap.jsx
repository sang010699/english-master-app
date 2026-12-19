import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../hooks.js';
import { ErrorBox, Page, ProgressBar, SkillScores, Spinner } from '../ui.jsx';

const STATUS = {
  done: { icon: '✅', text: 'Đã hoàn thành', cls: 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-900/10' },
  open: { icon: '▶️', text: 'Đang mở', cls: 'border-brand-300 bg-white ring-2 ring-brand-200 dark:border-brand-700 dark:bg-ink-800 dark:ring-brand-900' },
  locked: { icon: '🔒', text: 'Đang khóa', cls: 'border-slate-200 bg-slate-100/70 opacity-75 dark:border-ink-600 dark:bg-ink-800/60' },
};

function LessonTile({ l, index }) {
  const st = STATUS[l.status];
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-slate-500">Bài {l.level}.{index + 1}</div>
          <h4 className="font-bold leading-snug">{l.title}</h4>
        </div>
        <span className="text-xl" aria-hidden>{st.icon}</span>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-slate-500">{l.summary}</p>
      {l.status === 'locked'
        ? <p className="mt-3 rounded-lg bg-slate-200/70 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:bg-ink-700 dark:text-slate-300">Hoàn thành bài trước (10/10 cả 4 kỹ năng) để mở khóa.</p>
        : <div className="mt-3"><SkillScores scores={l.scores} compact /></div>}
      <div className="mt-2 text-xs font-semibold text-slate-500">{st.text}</div>
    </>
  );
  const base = `block rounded-2xl border p-4 transition ${st.cls}`;
  return l.status === 'locked'
    ? <div className={`${base} cursor-not-allowed`} aria-disabled="true" title="Bài học đang bị khóa">{body}</div>
    : <Link id={`lesson-${l.id}`} to={`/lesson/${l.id}`} className={`${base} hover:-translate-y-0.5 hover:shadow-soft`}>{body}</Link>;
}

export default function Roadmap() {
  const { data, error, loading } = useApi('/roadmap');
  useEffect(() => {
    if (data?.summary.current) document.getElementById(`lesson-${data.summary.current.id}`)?.scrollIntoView({ block: 'center' });
  }, [data]);
  if (loading) return <Page><Spinner /></Page>;
  if (error) return <Page><ErrorBox error={error} /></Page>;
  const { levels, summary } = data;
  return (
    <Page className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Lộ trình học</h1>
          <p className="text-slate-500">{levels.length} cấp độ • {summary.totalLessons} bài học • học lần lượt từ trên xuống</p>
        </div>
        <div className="w-full max-w-xs"><div className="mb-1 text-sm font-semibold">{summary.lessonsDone}/{summary.totalLessons} bài hoàn thành ({summary.percent}%)</div><ProgressBar value={summary.percent} /></div>
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
        <span>✅ Hoàn thành</span><span>▶️ Đang mở</span><span>🔒 Bị khóa</span>
      </div>
      {levels.map((lv) => (
        <section key={lv.level} className="card">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className={`grid h-11 w-11 place-items-center rounded-xl font-extrabold text-white ${lv.status === 'locked' ? 'bg-slate-400' : 'bg-brand-600'}`}>{lv.level}</span>
              <div><h2 className="font-extrabold">Level {lv.level}: {lv.title}</h2><p className="text-sm text-slate-500">{lv.desc}</p></div>
            </div>
            <div className="w-40"><div className="mb-1 text-right text-xs font-semibold text-slate-500">{lv.done}/{lv.total} bài</div><ProgressBar value={Math.round((100 * lv.done) / lv.total)} /></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lv.lessons.map((l, i) => <LessonTile key={l.id} l={l} index={i} />)}
          </div>
        </section>
      ))}
    </Page>
  );
}
