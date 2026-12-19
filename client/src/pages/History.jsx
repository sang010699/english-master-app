import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fmtDate, useApi } from '../hooks.js';
import { LineChart } from '../charts.jsx';
import { ErrorBox, Page, ScoreBadge, SKILLS, SkillScores, Spinner } from '../ui.jsx';

const TABS = [['', 'Tất cả'], ...SKILLS.map((s) => [s.key, s.label]), ['exam', 'Kiểm tra']];

export default function History() {
  const [skill, setSkill] = useState('');
  const { data, error, loading } = useApi(skill ? `/history?skill=${skill}` : '/history');
  if (error) return <Page><ErrorBox error={error} /></Page>;
  const attempts = data?.attempts || [];
  const chrono = [...attempts].reverse().slice(-40);

  return (
    <Page className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">Kết quả & lịch sử điểm</h1>
        <p className="text-slate-500">Mọi lần làm bài đều được lưu. Điểm cao nhất của mỗi kỹ năng là điểm dùng để mở khóa bài.</p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist">
        {TABS.map(([k, t]) => (
          <button key={k} role="tab" aria-selected={skill === k} onClick={() => setSkill(k)} className={skill === k ? 'btn-primary' : 'btn-ghost'}>{t}</button>
        ))}
      </div>

      {loading ? <Spinner /> : (
        <>
          <div className="card">
            <h2 className="mb-3 font-bold">Biểu đồ điểm theo thời gian</h2>
            <LineChart points={chrono.map((a) => ({ x: `${a.lessonTitle} – ${a.skillLabel} (${fmtDate(a.createdAt)})`, y: a.score, skill: a.skill }))} />
          </div>

          <div className="card !p-0 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-ink-600">
              <thead className="bg-slate-50 dark:bg-ink-700"><tr><th className="th">Thời gian</th><th className="th">Bài học</th><th className="th">Kỹ năng</th><th className="th">Điểm</th></tr></thead>
              <tbody className="divide-y divide-slate-100 dark:divide-ink-700">
                {attempts.map((a) => (
                  <tr key={a.id}>
                    <td className="td whitespace-nowrap text-slate-500">{fmtDate(a.createdAt)}</td>
                    <td className="td">{a.lessonId.startsWith('level-') ? a.lessonTitle : <Link className="font-medium hover:underline" to={`/lesson/${a.lessonId}`}>{a.lessonTitle}</Link>}</td>
                    <td className="td">{a.skillLabel}</td>
                    <td className="td"><ScoreBadge score={a.score} small /></td>
                  </tr>
                ))}
                {!attempts.length && <tr><td className="td py-10 text-center text-slate-500" colSpan={4}>Chưa có lần làm bài nào. <Link className="font-semibold text-brand-700 hover:underline" to="/roadmap">Bắt đầu học ngay →</Link></td></tr>}
              </tbody>
            </table>
          </div>

          {!skill && (
            <div className="card">
              <h2 className="mb-3 font-bold">Điểm cao nhất theo từng bài</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {data.lessons.map((l) => (
                  <div key={l.id} className="rounded-xl border border-slate-200 p-3 dark:border-ink-600">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Link to={`/lesson/${l.id}`} className="font-semibold hover:underline">{l.title}</Link>
                      <span className="text-xs">{l.status === 'done' ? '✅' : l.status === 'open' ? '▶️' : '🔒'}</span>
                    </div>
                    <SkillScores scores={l.scores} compact />
                  </div>
                ))}
                {!data.lessons.length && <p className="text-sm text-slate-500">Chưa có dữ liệu.</p>}
              </div>
            </div>
          )}
        </>
      )}
    </Page>
  );
}
