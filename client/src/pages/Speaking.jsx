import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApi } from '../hooks.js';
import { listen, micErrorText, stopSpeaking, sttSupported } from '../speech.js';
import { SkillShell, SubmitBar } from '../components/exercise.jsx';
import { AudioButton, ResultHeader, useNotify, useResultNotifier } from '../ui.jsx';

/** Kết quả chấm một câu nói. */
function PhraseResult({ r }) {
  if (!r) return null;
  return (
    <div className={`mt-3 rounded-xl border p-3 text-sm anim-slide ${r.ok ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/10' : 'border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-900/10'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <b className={r.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}>{r.ok ? '✓ Phát âm chính xác!' : '✗ Cần sửa lại'}</b>
        <span className="chip bg-white/70 text-slate-700 dark:bg-ink-700 dark:text-slate-200">Độ chính xác: {r.accuracy}%</span>
      </div>
      {r.heard && <p className="mt-1">Máy nghe được: <i>“{r.heard}”</i></p>}
      {r.errors?.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5">{r.errors.map((e, i) => <li key={i}>{e.msg}</li>)}</ul>
      )}
      {r.tips?.length > 0 && (
        <div className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-amber-900 dark:bg-amber-900/20 dark:text-amber-100">
          <b>💡 Cách sửa:</b>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">{r.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export default function Speaking() {
  const { id } = useParams();
  const state = useApi(`/lessons/${id}/speaking`);
  const [alts, setAlts] = useState({});
  const [checks, setChecks] = useState({});
  const [typed, setTyped] = useState({});
  const [usedTyped, setUsedTyped] = useState(false);
  const [rec, setRec] = useState(null);
  const [msg, setMsg] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const stopRef = useRef(null);
  const notifyResult = useResultNotifier();
  const { toast } = useNotify();
  const d = state.data;
  const phrases = d?.phrases || [];

  const check = async (index, alternatives, source) => {
    const r = await api(`/lessons/${id}/speaking/check`, { method: 'POST', body: { index, alternatives, source } });
    setAlts((a) => ({ ...a, [index]: alternatives }));
    setChecks((c) => ({ ...c, [index]: r }));
    if (source === 'typed') setUsedTyped(true);
  };

  const toggleRec = async (i) => {
    if (rec === i) { stopRef.current?.(); return; }
    stopSpeaking(); setMsg(''); setRec(i);
    const { promise, stop } = listen();
    stopRef.current = stop;
    try {
      const a = await promise;
      await check(i, a, 'mic');
    } catch (e) {
      setMsg(e.message === 'NOT_SUPPORTED' ? 'Trình duyệt không hỗ trợ nhận diện giọng nói.' : micErrorText(e.message));
    } finally { setRec(null); }
  };

  const checkTyped = async (i) => {
    try { await check(i, [typed[i] || ''], 'typed'); } catch (e) { setMsg(e.message); }
  };

  const submit = async () => {
    setBusy(true);
    try {
      const r = await api(`/lessons/${id}/speaking/submit`, { method: 'POST', body: { transcripts: phrases.map((p) => alts[p.index] || []), source: usedTyped ? 'typed' : 'mic' } });
      setRes(r); notifyResult(r, 'Speaking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setChecks({}); setAlts({}); setTyped({}); setUsedTyped(false); setMsg(''); window.scrollTo({ top: 0 }); };

  const done = phrases.filter((p) => alts[p.index]).length;
  const list = res ? res.results : phrases.map((p) => ({ ...p, ...checks[p.index], _live: true }));

  return (
    <SkillShell id={id} skill="speaking" state={state} intro="Nghe câu mẫu, bấm micro rồi đọc to câu tiếng Anh. Hệ thống nhận diện giọng nói, so với câu mẫu và chỉ ra từ bạn nói sai. Phiên âm tiếng Việt giúp bạn đọc dễ hơn.">
      {d && (
        <div className="space-y-4">
          {!sttSupported && (
            <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-100">
              <b>Trình duyệt này chưa hỗ trợ nhận diện giọng nói.</b> Hãy mở trang bằng <b>Google Chrome</b> hoặc <b>Microsoft Edge</b> (cần Internet và cho phép micro).
              {d.allowTyped ? ' Chế độ gõ thử nghiệm đang BẬT (ALLOW_TYPED_SPEAKING=true) nên bạn có thể gõ thay cho nói.' : ' Phần Speaking bắt buộc dùng micro nên không thể làm bằng cách gõ.'}
            </div>
          )}
          {msg && <div role="alert" className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 dark:bg-amber-900/20 dark:text-amber-100">{msg}</div>}
          {res && <ResultHeader res={res} onRetry={retry} lessonId={id} />}

          {list.map((p, i) => (
            <div key={p.index} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-3">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${p.ok === undefined ? 'bg-brand-600' : p.ok ? 'bg-emerald-500' : 'bg-red-500'}`}>{p.ok ? '✓' : i + 1}</span>
                  <div>
                    <div className="text-xl font-extrabold">{p.en}</div>
                    <div className="font-semibold text-brand-700 dark:text-brand-300">Đọc như: {p.phon}</div>
                    <div className="text-sm text-slate-500">{p.vi}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <AudioButton lines={p.en} label="Nghe mẫu" />
                  {!res && (
                    <button type="button" disabled={!sttSupported} onClick={() => toggleRec(p.index)}
                      className={`btn ${rec === p.index ? 'rec-pulse bg-red-600 text-white' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>
                      {rec === p.index ? '⏹ Đang nghe… bấm để dừng' : checks[p.index] ? '🎤 Nói lại' : '🎤 Bấm để nói'}
                    </button>
                  )}
                </div>
              </div>
              {!res && d.allowTyped && (
                <div className="mt-3 flex gap-2">
                  <input className="input" placeholder="(Chế độ thử nghiệm) gõ câu bạn nói…" value={typed[p.index] || ''} onChange={(e) => setTyped((t) => ({ ...t, [p.index]: e.target.value }))} />
                  <button className="btn-ghost" onClick={() => checkTyped(p.index)}>Kiểm tra</button>
                </div>
              )}
              <PhraseResult r={p.ok === undefined ? null : p} />
            </div>
          ))}

          {!res && <SubmitBar done={done} total={phrases.length} onSubmit={submit} busy={busy} label="Nộp bài & chấm điểm" />}
        </div>
      )}
    </SkillShell>
  );
}
