import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import { fmtDate, useApi } from '../hooks.js';
import { Page, ProgressBar, ThemeToggle, useNotify } from '../ui.jsx';
import { sttSupported, ttsSupported } from '../speech.js';

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const { toast } = useNotify();
  const nav = useNavigate();
  const stats = useApi('/stats');
  const [name, setName] = useState(user.name);
  const [pw, setPw] = useState({ current: '', next: '' });
  const [confirm, setConfirm] = useState('');

  const saveName = async (e) => {
    e.preventDefault();
    try { const d = await api('/me', { method: 'PATCH', body: { name } }); setUser(d.user); toast('Đã cập nhật họ tên.', 'success'); } catch (ex) { toast(ex.message, 'error'); }
  };
  const savePw = async (e) => {
    e.preventDefault();
    try { await api('/me/password', { method: 'POST', body: pw }); setPw({ current: '', next: '' }); toast('Đã đổi mật khẩu.', 'success'); } catch (ex) { toast(ex.message, 'error'); }
  };
  const reset = async () => {
    try { await api('/me/reset', { method: 'POST', body: { confirm: 'RESET' } }); setConfirm(''); stats.reload(); toast('Đã xóa toàn bộ tiến độ. Bạn bắt đầu lại từ Level 0.', 'success'); } catch (ex) { toast(ex.message, 'error'); }
  };

  const s = stats.data;
  return (
    <Page className="max-w-3xl space-y-5">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Hồ sơ cá nhân</h1>

      <div className="card flex flex-wrap items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-600 text-2xl font-extrabold text-white">{user.name.trim()[0]?.toUpperCase()}</div>
        <div className="flex-1">
          <div className="text-lg font-bold">{user.name}</div>
          <div className="text-sm text-slate-500">{user.email} • Tham gia {fmtDate(user.createdAt)}</div>
        </div>
        <button className="btn-ghost" onClick={() => { logout(); nav('/'); }}>Đăng xuất</button>
      </div>

      {s && (
        <div className="card">
          <h2 className="font-bold">Thành tích</h2>
          <div className="mt-3 grid grid-cols-3 gap-3 text-center">
            <div><div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">{s.summary.lessonsDone}/{s.summary.totalLessons}</div><div className="text-xs text-slate-500">Bài hoàn thành</div></div>
            <div><div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">{s.attemptsTotal}</div><div className="text-xs text-slate-500">Lần làm bài</div></div>
            <div><div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">{s.streak}</div><div className="text-xs text-slate-500">Ngày liên tiếp</div></div>
          </div>
          <ProgressBar className="mt-4" value={s.summary.percent} />
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <form onSubmit={saveName} className="card space-y-3">
          <h2 className="font-bold">Đổi họ tên</h2>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={50} required aria-label="Họ tên" />
          <button className="btn-primary">Lưu</button>
        </form>
        <form onSubmit={savePw} className="card space-y-3">
          <h2 className="font-bold">Đổi mật khẩu</h2>
          <input className="input" type="password" placeholder="Mật khẩu hiện tại" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} autoComplete="current-password" required />
          <input className="input" type="password" placeholder="Mật khẩu mới (≥ 6 ký tự)" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} autoComplete="new-password" minLength={6} required />
          <button className="btn-primary">Đổi mật khẩu</button>
        </form>
      </div>

      <div className="card space-y-2">
        <h2 className="font-bold">Giao diện & thiết bị</h2>
        <div className="flex items-center gap-3 text-sm"><ThemeToggle /> Chuyển chế độ sáng / tối</div>
        <p className="text-sm">🔊 Đọc giọng nói (nghe): <b>{ttsSupported ? 'được hỗ trợ' : 'không hỗ trợ'}</b> • 🎤 Nhận diện giọng nói (nói): <b>{sttSupported ? 'được hỗ trợ' : 'không hỗ trợ – hãy dùng Chrome/Edge'}</b></p>
      </div>

      <div className="card space-y-2 border-red-200 dark:border-red-900">
        <h2 className="font-bold text-red-700 dark:text-red-300">Vùng nguy hiểm</h2>
        <p className="text-sm text-slate-500">Xóa toàn bộ điểm và lịch sử làm bài của tài khoản này, học lại từ đầu. Không thể hoàn tác. Gõ <b>RESET</b> để xác nhận.</p>
        <div className="flex gap-2"><input className="input max-w-[10rem]" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="RESET" aria-label="Gõ RESET" /><button className="btn-danger" disabled={confirm !== 'RESET'} onClick={reset}>Xóa tiến độ</button></div>
      </div>
    </Page>
  );
}
