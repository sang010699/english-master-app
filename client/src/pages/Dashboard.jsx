import { Link } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import { useApi, fmtDay } from '../hooks.js';
import { BarChart, LineChart, Ring, skillColor } from '../charts.jsx';
import { ErrorBox, Page, ProgressBar, SKILLS, SkillScores, Spinner } from '../ui.jsx';

const Stat = ({ icon, value, label }) => (
  <div className="card flex items-center gap-3">
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl dark:bg-brand-900/40">{icon}</span>
    <div><div className="text-2xl font-extrabold leading-none">{value}</div><div className="mt-1 text-xs text-slate-500">{label}</div></div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const stats = useApi('/stats');
  const road = useApi('/roadmap');
  if (stats.loading || road.loading) return <Page><Spinner /></Page>;
  if (stats.error || road.error) return <Page><ErrorBox error={stats.error || road.error} /></Page>;
  const s = stats.data;
  const cur = s.summary.current;
  const curLesson = cur && road.data.levels.flatMap((l) => l.lessons).find((x) => x.id === cur.id);
  const finished = !cur;

  return (
    <Page className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">Xin chào, {user.name} 👋</h1>
        <p className="text-slate-500">Mỗi ngày một chút – đạt 10/10 cả 4 kỹ năng để đi tiếp.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card flex items-center gap-5 lg:col-span-1">
          <Ring value={s.summary.percent} label="hoàn thành" />
          <div className="flex-1">
            <div className="text-sm font-semibold">Tiến độ học tập</div>
            <div className="mt-1 text-xs text-slate-500">{s.summary.lessonsDone}/{s.summary.totalLessons} bài đã đạt 10/10 cả 4 kỹ năng</div>
            <ProgressBar className="mt-3" value={s.summary.percent} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 lg:col-span-2">
          <Stat icon="✅" value={s.summary.lessonsDone} label="Bài hoàn thành" />
          <Stat icon="📝" value={s.attemptsTotal} label="Lần làm bài" />
          <Stat icon="🔥" value={s.streak} label="Ngày liên tiếp" />
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-brand-600">{finished ? 'Khóa học' : `Bài đang học • Level ${cur.level}`}</div>
            <h2 className="text-xl font-extrabold">{finished ? '🎓 Bạn đã hoàn thành toàn bộ khóa học!' : cur.title}</h2>
            {!finished && <p className="mt-1 text-sm text-slate-500">{cur.summary}</p>}
          </div>
          {!finished && <Link to={`/lesson/${cur.id}`} className="btn-primary">Học tiếp →</Link>}
        </div>
        {curLesson && <div className="mt-4"><SkillScores scores={curLesson.scores} /></div>}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 font-bold">Điểm trung bình theo kỹ năng</h2>
          <BarChart data={SKILLS.map((k) => ({ label: k.label, value: s.skillAvg[k.key], color: skillColor(k.key) }))} />
          <p className="mt-2 text-xs text-slate-500">Tính theo điểm cao nhất của mỗi bài đã làm.</p>
        </div>
        <div className="card">
          <h2 className="mb-3 font-bold">Điểm các lần làm bài gần đây</h2>
          <LineChart points={s.recent.map((r) => ({ x: `${r.lessonTitle} – ${r.skill} (${fmtDay(r.createdAt)})`, y: r.score, skill: r.skill }))} />
          <p className="mt-2 text-xs text-slate-500">Chấm xanh lá = đạt 10/10.</p>
        </div>
      </div>

      <div className="card">
        <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">Tiến độ theo cấp độ</h2><Link to="/roadmap" className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">Xem lộ trình →</Link></div>
        <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {s.levels.map((lv) => (
            <div key={lv.level}>
              <div className="mb-1 flex justify-between text-sm"><span className="font-medium">Level {lv.level}: {lv.title}</span><span className="text-slate-500">{lv.done}/{lv.total}</span></div>
              <ProgressBar value={Math.round((100 * lv.done) / lv.total)} />
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}
