import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import { speak, stopSpeaking, ttsSupported } from './speech.js';

export const SKILLS = [
  { key: 'listening', label: 'Listening', vi: 'Nghe', icon: '🎧', color: 'bg-blue-500' },
  { key: 'speaking', label: 'Speaking', vi: 'Nói', icon: '🗣️', color: 'bg-cyan-500' },
  { key: 'reading', label: 'Reading', vi: 'Đọc', icon: '📖', color: 'bg-indigo-500' },
  { key: 'writing', label: 'Writing', vi: 'Viết', icon: '✍️', color: 'bg-sky-500' },
];
export const skillMeta = (k) => SKILLS.find((s) => s.key === k) || { label: 'Kiểm tra', vi: 'Kiểm tra', icon: '📝' };

/* ---------------- Theme ---------------- */
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('em-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
    setDark(next);
  };
  return [dark, toggle];
}

export function ThemeToggle() {
  const [dark, toggle] = useTheme();
  return (
    <button onClick={toggle} className="btn-ghost !px-3" aria-label="Chuyển chế độ sáng/tối" title={dark ? 'Chuyển sang sáng' : 'Chuyển sang tối'}>
      {dark ? '☀️' : '🌙'}
    </button>
  );
}

/* ---------------- Toast + Celebration ---------------- */
const NotifyCtx = createContext(null);
export const useNotify = () => useContext(NotifyCtx);

export function NotifyProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [party, setParty] = useState(null);
  const idRef = useRef(0);
  const toast = useCallback((text, type = 'info') => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, text, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);
  const celebrate = useCallback((o) => setParty(o), []);
  const tone = { success: 'bg-emerald-600', error: 'bg-red-600', info: 'bg-brand-700' };
  return (
    <NotifyCtx.Provider value={{ toast, celebrate }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`anim-slide pointer-events-auto max-w-md rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${tone[t.type] || tone.info}`}>{t.text}</div>
        ))}
      </div>
      {party && <Celebration {...party} onClose={() => setParty(null)} />}
    </NotifyCtx.Provider>
  );
}

function Celebration({ title, text, cta, to, onClose }) {
  const nav = useNavigate();
  const bits = Array.from({ length: 28 }, (_, i) => i);
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-2xl anim-pop dark:bg-ink-800">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {bits.map((i) => (
            <span key={i} className="absolute text-xl" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%`, opacity: 0.8, transform: `rotate(${i * 25}deg)` }}>{['🎉', '⭐', '✨', '🎊'][i % 4]}</span>
          ))}
        </div>
        <div className="relative">
          <div className="text-6xl">🏆</div>
          <h2 className="mt-3 text-2xl font-extrabold text-brand-700 dark:text-brand-300">{title}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{text}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            {cta && to && <button className="btn-primary" onClick={() => { onClose(); nav(to); }}>{cta}</button>}
            <button className="btn-ghost" onClick={onClose}>Đóng</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Layout ---------------- */
export function Logo({ to = '/' }) {
  return (
    <Link to={to} className="flex items-center gap-2 font-extrabold tracking-tight">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm text-white shadow-soft">EM</span>
      <span className="hidden text-brand-800 dark:text-brand-200 sm:block">ENGLISH MASTER</span>
    </Link>
  );
}

const links = [['/dashboard', 'Tổng quan'], ['/roadmap', 'Lộ trình'], ['/exam', 'Kiểm tra'], ['/history', 'Kết quả'], ['/profile', 'Hồ sơ']];

export function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const cls = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-ink-700'}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-ink-600 dark:bg-ink-900/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Logo to={user ? '/dashboard' : '/'} />
        {user && <nav className="hidden items-center gap-1 md:flex">{links.map(([to, t]) => <NavLink key={to} to={to} className={cls}>{t}</NavLink>)}</nav>}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <span className="hidden text-sm font-medium text-slate-600 dark:text-slate-300 lg:block">Xin chào, {user.name}</span>
              <button className="btn-ghost hidden md:inline-flex" onClick={() => { logout(); nav('/'); }}>Đăng xuất</button>
              <button className="btn-ghost md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Mở menu">☰</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Đăng nhập</Link>
              <Link to="/register" className="btn-primary hidden sm:inline-flex">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
      {user && open && (
        <nav className="border-t border-slate-200 p-3 md:hidden dark:border-ink-600">
          <div className="flex flex-col gap-1" onClick={() => setOpen(false)}>
            {links.map(([to, t]) => <NavLink key={to} to={to} className={cls}>{t}</NavLink>)}
            <button className="btn-ghost mt-2" onClick={() => { logout(); nav('/'); }}>Đăng xuất</button>
          </div>
        </nav>
      )}
    </header>
  );
}

export const Page = ({ children, className = '' }) => <main className={`mx-auto w-full max-w-6xl px-4 py-6 sm:py-8 ${className}`}>{children}</main>;

/* ---------------- Basic widgets ---------------- */
export const Spinner = ({ text = 'Đang tải…' }) => (
  <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />{text}
  </div>
);

export function ErrorBox({ error, back }) {
  const locked = error?.status === 403;
  return (
    <div className="card mx-auto max-w-xl text-center">
      <div className="text-4xl">{locked ? '🔒' : '⚠️'}</div>
      <p className="mt-3 font-medium">{error?.message || 'Có lỗi xảy ra.'}</p>
      <div className="mt-4 flex justify-center gap-2">
        {back && <Link to={back} className="btn-primary">Quay lại</Link>}
        <Link to="/roadmap" className="btn-ghost">Xem lộ trình</Link>
      </div>
    </div>
  );
}

export function ProgressBar({ value, className = '' }) {
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-brand-100 dark:bg-ink-600 ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function ScoreBadge({ score, small }) {
  const done = score !== null && score !== undefined && score >= 10;
  const none = score === null || score === undefined;
  const cls = done ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : none ? 'bg-slate-100 text-slate-500 dark:bg-ink-700 dark:text-slate-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300';
  return <span className={`chip ${cls} ${small ? '!px-2 !py-0.5 !text-[11px]' : ''}`}>{none ? '–' : score}/10{done ? ' ✓' : ''}</span>;
}

export function SkillScores({ scores, compact }) {
  return (
    <div className={`grid gap-2 ${compact ? 'grid-cols-4' : 'grid-cols-2 sm:grid-cols-4'}`}>
      {SKILLS.map((s) => (
        <div key={s.key} className="rounded-xl border border-slate-200 p-2 text-center dark:border-ink-600">
          <div className="text-lg">{s.icon}</div>
          {!compact && <div className="text-xs font-semibold text-slate-500">{s.label}</div>}
          <ScoreBadge score={scores?.[s.key]} small />
        </div>
      ))}
    </div>
  );
}

/** Nút phát âm thanh tiếng Anh. lines: string | [{who,en}] */
export function AudioButton({ lines, label = 'Nghe', className = 'btn-soft', slow = true, size = '' }) {
  const [state, setState] = useState('idle');
  useEffect(() => () => stopSpeaking(), []);
  if (!ttsSupported) return <span className="text-xs text-red-500">Trình duyệt không hỗ trợ đọc giọng nói</span>;
  const play = async (rate) => {
    if (state === 'playing') { stopSpeaking(); setState('idle'); return; }
    setState('playing');
    try { await speak(lines, { rate }); } catch { /* ignore */ }
    setState('idle');
  };
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" className={`${className} ${size}`} onClick={() => play(0.9)} aria-label={`Phát âm thanh: ${label}`}>
        {state === 'playing' ? '⏹ Dừng' : `🔊 ${label}`}
      </button>
      {slow && state === 'idle' && <button type="button" className="btn-ghost !px-3 !py-2 !text-xs" onClick={() => play(0.6)} title="Nghe chậm">🐢 Chậm</button>}
    </span>
  );
}

export function Table({ rows }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-ink-600">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-ink-600">
        <thead className="bg-slate-50 dark:bg-ink-700"><tr>{head.map((h) => <th key={h} className="th">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-slate-100 dark:divide-ink-700">
          {body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`td ${j === 0 ? 'font-semibold' : ''}`}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** Kết quả sau khi nộp bài (dùng cho cả 4 kỹ năng). */
export function ResultHeader({ res, onRetry, lessonId }) {
  const perfect = res.perfect;
  return (
    <div className={`card anim-pop border-2 ${perfect ? 'border-emerald-400' : 'border-amber-400'}`}>
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <div className={`grid h-24 w-24 shrink-0 place-items-center rounded-full text-3xl font-extrabold text-white ${perfect ? 'bg-emerald-500' : 'bg-amber-500'}`}>{res.score}<span className="text-sm">/10</span></div>
        <div className="flex-1">
          <h2 className="text-xl font-extrabold">{perfect ? '🎉 Xuất sắc! Bạn đạt 10/10!' : 'Chưa đạt 10/10'}</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {perfect ? 'Kỹ năng này đã hoàn thành. ' : 'Bài tiếp theo chỉ mở khi cả 4 kỹ năng đều đạt đúng 10/10. Hãy xem các lỗi bên dưới, đọc phần giải thích rồi luyện lại – bạn được làm lại không giới hạn. '}
            {res.lessonCompleted ? 'Cả 4 kỹ năng của bài đã đạt 10/10 – bài tiếp theo đã được mở khóa!' : ''}
          </p>
          {res.correctCount !== undefined && <p className="mt-1 text-sm font-semibold">Đúng {res.correctCount}/{res.total} • Điểm cao nhất của bạn: <ScoreBadge score={res.bestScore} small /></p>}
        </div>
      </div>
      {res.skillScores && <div className="mt-4"><SkillScores scores={res.skillScores} compact /></div>}
      <div className="mt-4 flex flex-wrap gap-2">
        {onRetry && <button className="btn-primary" onClick={onRetry}>🔁 {perfect ? 'Làm lại' : 'Luyện lại'}</button>}
        <Link className="btn-ghost" to={`/lesson/${lessonId}`}>← Về bài học</Link>
        {res.lessonCompleted && res.nextLesson && <Link className="btn-soft" to={`/lesson/${res.nextLesson.id}`}>Bài tiếp theo: {res.nextLesson.title} →</Link>}
      </div>
    </div>
  );
}

/** Gọi khi nhận kết quả: thông báo 10/10 + mở khóa. */
export function useResultNotifier() {
  const { toast, celebrate } = useNotify();
  return (res, skillName) => {
    if (res.justCompleted) {
      celebrate({
        title: res.allCourseDone ? 'Bạn đã hoàn thành toàn bộ khóa học!' : 'Mở khóa bài mới!',
        text: res.allCourseDone ? 'Chúc mừng! 4 kỹ năng đều đạt 10/10 ở mọi bài học.' : `Cả 4 kỹ năng đều đạt 10/10. Bài "${res.nextLesson?.title}" đã được mở khóa.`,
        cta: res.nextLesson ? 'Học bài tiếp theo' : null, to: res.nextLesson ? `/lesson/${res.nextLesson.id}` : null,
      });
    } else if (res.perfect) toast(`🎉 ${skillName}: 10/10! Hoàn hảo!`, 'success');
    else toast(`${skillName}: ${res.score}/10 – cần đạt 10/10 để mở bài tiếp theo.`, 'info');
  };
}
