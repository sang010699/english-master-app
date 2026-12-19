import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';
import { Page } from '../ui.jsx';

export default function Auth({ mode }) {
  const isLogin = mode === 'login';
  const { user, login, register } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  if (user) return <Navigate to={loc.state?.from || '/dashboard'} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      if (isLogin) await login(f.email, f.password); else await register(f.name, f.email, f.password);
      nav(loc.state?.from || '/dashboard', { replace: true });
    } catch (ex) { setErr(ex.message); } finally { setBusy(false); }
  };

  return (
    <Page className="max-w-md">
      <div className="card mt-6 sm:mt-12">
        <h1 className="text-2xl font-extrabold">{isLogin ? 'Đăng nhập' : 'Tạo tài khoản'}</h1>
        <p className="mt-1 text-sm text-slate-500">{isLogin ? 'Tiếp tục hành trình học tiếng Anh của bạn.' : 'Mỗi tài khoản có tiến độ và điểm số riêng.'}</p>
        <form onSubmit={submit} className="mt-5 space-y-4">
          {!isLogin && (
            <div><label className="label" htmlFor="name">Họ tên</label><input id="name" className="input" value={f.name} onChange={set('name')} autoComplete="name" required maxLength={50} /></div>
          )}
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" className="input" value={f.email} onChange={set('email')} autoComplete="email" required /></div>
          <div><label className="label" htmlFor="pw">Mật khẩu {!isLogin && <span className="text-slate-400">(ít nhất 6 ký tự)</span>}</label><input id="pw" type="password" className="input" value={f.password} onChange={set('password')} autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={isLogin ? 1 : 6} /></div>
          {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-200">{err}</p>}
          <button className="btn-primary w-full" disabled={busy}>{busy ? 'Đang xử lý…' : isLogin ? 'Đăng nhập' : 'Đăng ký'}</button>
        </form>
        {isLogin && (
          <button type="button" className="btn-soft mt-3 w-full" onClick={() => setF({ ...f, email: 'demo@englishmaster.local', password: 'demo1234' })}>
            Điền tài khoản mẫu
          </button>
        )}
        <p className="mt-5 text-center text-sm text-slate-500">
          {isLogin ? <>Chưa có tài khoản? <Link className="font-semibold text-brand-700 hover:underline dark:text-brand-300" to="/register">Đăng ký</Link></> : <>Đã có tài khoản? <Link className="font-semibold text-brand-700 hover:underline dark:text-brand-300" to="/login">Đăng nhập</Link></>}
        </p>
        {isLogin && <p className="mt-2 text-center text-xs text-slate-400">Tài khoản mẫu chỉ có sau khi chạy <code>npm run seed</code>.</p>}
      </div>
    </Page>
  );
}
