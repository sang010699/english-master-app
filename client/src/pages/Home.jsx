import { Link } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import { useApi } from '../hooks.js';
import { SKILLS } from '../ui.jsx';

const skillText = {
  listening: 'Nghe câu và hội thoại, trả lời trắc nghiệm. Nghe lại bao nhiêu lần tùy ý.',
  speaking: 'Nói vào micro, hệ thống nhận diện giọng nói và chỉ ra từ bạn phát âm sai.',
  reading: 'Đoạn văn từ dễ đến khó, có từ vựng, trắc nghiệm và điền từ.',
  writing: 'Viết câu và đoạn văn; chỉ lỗi ngữ pháp, chính tả và giải thích bằng tiếng Việt.',
};

function Example({ ok, scores }) {
  return (
    <div className={`card border-2 ${ok ? 'border-emerald-400' : 'border-red-300'}`}>
      <div className="grid grid-cols-2 gap-2 text-sm">
        {SKILLS.map((s, i) => (
          <div key={s.key} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-ink-700">
            <span>{s.icon} {s.label}</span>
            <b className={scores[i] === 10 ? 'text-emerald-600' : 'text-red-600'}>{scores[i]}/10</b>
          </div>
        ))}
      </div>
      <p className={`mt-3 text-center text-sm font-extrabold ${ok ? 'text-emerald-600' : 'text-red-600'}`}>
        {ok ? '🔓 ĐƯỢC MỞ KHÓA BÀI TIẾP THEO' : '🔒 KHÔNG ĐƯỢC MỞ KHÓA BÀI TIẾP THEO'}
      </p>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();
  const { data } = useApi('/levels');
  const cta = user ? { to: '/dashboard', text: 'Vào học tiếp' } : { to: '/register', text: 'Bắt đầu học miễn phí' };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="chip bg-white/15 text-white">Dành cho người mất gốc • Giải thích bằng tiếng Việt</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">Học tiếng Anh <span className="text-brand-100">từ số 0</span></h1>
            <p className="mt-4 max-w-lg text-lg text-brand-50">
              Lộ trình {data?.levels?.length || 11} cấp độ từ bảng chữ cái đến giao tiếp nâng cao. Đủ 4 kỹ năng Nghe – Nói – Đọc – Viết, có phiên âm tiếng Việt dễ đọc.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={cta.to} className="btn bg-white !px-6 !py-3 text-brand-700 shadow-lg hover:bg-brand-50">{cta.text}</Link>
              {!user && <Link to="/login" className="btn border border-white/40 !px-6 !py-3 text-white hover:bg-white/10">Tôi đã có tài khoản</Link>}
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-brand-100">Ví dụ một bài học</p>
            <div className="mt-3 space-y-3 text-slate-900">
              <div className="rounded-2xl bg-white p-4 shadow">
                <div className="text-xs font-semibold uppercase text-brand-600">Từ vựng</div>
                <div className="mt-1 flex items-baseline justify-between"><b className="text-xl">Hello</b><span className="text-slate-500">/hơ-lâu/ • Xin chào</span></div>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow">
                <div className="text-xs font-semibold uppercase text-brand-600">Câu mẫu</div>
                <b className="text-lg">How are you?</b>
                <div className="text-sm text-slate-500">hao a diu • Bạn khỏe không?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">4 kỹ năng trong mỗi bài học</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <div key={s.key} className="card transition hover:-translate-y-1 hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-2xl dark:bg-brand-900/40">{s.icon}</div>
              <h3 className="mt-3 font-bold">{s.label} – {s.vi}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{skillText[s.key]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-ink-800">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-extrabold sm:text-3xl">Quy tắc mở khóa: học chắc mới được đi tiếp</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600 dark:text-slate-300">
            Mỗi kỹ năng chấm từ 0 đến 10. Chỉ khi <b>cả 4 kỹ năng đều đạt đúng 10/10</b> bài tiếp theo mới mở. Điểm được kiểm tra trên máy chủ nên không thể mở khóa bằng cách chỉnh giao diện. Bạn được làm lại không giới hạn.
          </p>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
            <Example ok={false} scores={[10, 8, 10, 9]} />
            <Example ok scores={[10, 10, 10, 10]} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">Lộ trình {data?.levels?.length || 11} cấp độ</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.levels || []).map((lv) => (
            <div key={lv.level} className="card flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 font-extrabold text-white">{lv.level}</span>
              <div>
                <h3 className="font-bold leading-snug">{lv.title}</h3>
                <p className="text-sm text-slate-500">{lv.desc}</p>
                <p className="mt-1 text-xs font-semibold text-brand-700 dark:text-brand-300">{lv.lessons} bài học</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to={cta.to} className="btn-primary !px-8 !py-3 text-base">{cta.text}</Link>
        </div>
      </section>
    </>
  );
}
