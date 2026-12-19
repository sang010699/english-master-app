import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApi } from '../hooks.js';
import { SkillShell, SubmitBar } from '../components/exercise.jsx';
import { ResultHeader, useNotify, useResultNotifier } from '../ui.jsx';

function Errors({ r, showCorrect }) {
  return (
    <div className={`mt-3 rounded-xl border p-3 text-sm anim-slide ${r.ok ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/10' : 'border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-900/10'}`}>
      {r.ok ? <b className="text-emerald-700 dark:text-emerald-300">✓ Chính xác!</b> : (
        <>
          <b className="text-red-700 dark:text-red-300">Lỗi cần sửa:</b>
          <ul className="mt-1 list-disc space-y-1 pl-5">{r.errors.map((e, i) => <li key={i}>{e.msg}</li>)}</ul>
        </>
      )}
      {!r.ok && showCorrect && r.correct && <p className="mt-2">Câu đúng: <b className="text-emerald-700 dark:text-emerald-300">{r.correct}</b></p>}
      {!r.ok && r.explain && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-amber-900 dark:bg-amber-900/20 dark:text-amber-100">💡 {r.explain}</p>}
    </div>
  );
}

function FreePractice() {
  const [text, setText] = useState('');
  const [out, setOut] = useState(null);
  const [busy, setBusy] = useState(false);
  const { toast } = useNotify();
  const run = async () => {
    setBusy(true);
    try { setOut(await api('/writing/free', { method: 'POST', body: { text } })); } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  return (
    <div className="card">
      <h2 className="text-lg font-extrabold">✨ Viết tự do (luyện thêm)</h2>
      <p className="text-sm text-slate-500">Nhập câu hoặc đoạn văn tiếng Anh bất kỳ để kiểm tra chính tả và ngữ pháp cơ bản. Phần này chỉ để luyện, không tính vào điểm mở khóa.</p>
      <textarea className="input mt-3 min-h-28" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ví dụ: My name is Lan. I am a student." spellCheck={false} />
      <button className="btn-primary mt-3" disabled={busy || !text.trim()} onClick={run}>{busy ? 'Đang kiểm tra…' : 'Kiểm tra bài viết'}</button>
      {out && (
        <div className="mt-3 text-sm">
          <p className="font-bold">Điểm: {out.score}/10 • {out.words} từ</p>
          {out.errors.length ? <ul className="mt-1 list-disc space-y-1 pl-5">{out.errors.map((e, i) => <li key={i}>{e.msg}</li>)}</ul> : <p className="text-emerald-600">Không phát hiện lỗi chính tả hoặc ngữ pháp cơ bản. 🎉</p>}
        </div>
      )}
    </div>
  );
}

export default function Writing() {
  const { id } = useParams();
  const state = useApi(`/lessons/${id}/writing`);
  const [answers, setAnswers] = useState({});
  const [checks, setChecks] = useState({});
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const notifyResult = useResultNotifier();
  const { toast } = useNotify();
  const tasks = state.data?.tasks || [];
  const filled = tasks.filter((t) => (answers[t.index] || '').trim()).length;
  const set = (i, v) => { setAnswers((a) => ({ ...a, [i]: v })); setChecks((c) => { const n = { ...c }; delete n[i]; return n; }); };

  const quickCheck = async (i) => {
    try {
      const r = await api(`/lessons/${id}/writing/check`, { method: 'POST', body: { index: i, text: answers[i] || '' } });
      setChecks((c) => ({ ...c, [i]: r }));
    } catch (e) { toast(e.message, 'error'); }
  };
  const submit = async () => {
    setBusy(true);
    try {
      const r = await api(`/lessons/${id}/writing/submit`, { method: 'POST', body: { answers: tasks.map((t) => answers[t.index] || '') } });
      setRes(r); notifyResult(r, 'Writing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setChecks({}); window.scrollTo({ top: 0 }); };

  return (
    <SkillShell id={id} skill="writing" state={state} intro="Viết câu hoặc đoạn văn tiếng Anh theo yêu cầu. Hệ thống kiểm tra từ vựng, ngữ pháp, chính tả, chữ hoa và dấu câu; chỉ lỗi cụ thể, đưa câu đúng và giải thích bằng tiếng Việt. Chấm trên thang 10.">
      <div className="space-y-4">
        {res && <ResultHeader res={res} onRetry={retry} lessonId={id} />}
        {tasks.map((t, i) => {
          const r = res?.results[i];
          const live = checks[t.index];
          return (
            <div key={t.index} className={`card ${r ? (r.ok ? 'border-l-4 !border-l-emerald-500' : 'border-l-4 !border-l-red-500') : ''}`}>
              <div className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t.prompt}</p>
                  {t.hint && <p className="mt-0.5 text-sm text-slate-500">Gợi ý: {t.hint}</p>}
                  {t.checklist?.length > 0 && (
                    <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      {t.minSentences && <li>Viết ít nhất {t.minSentences} câu{t.minWords ? `, ${t.minWords} từ` : ''}.</li>}
                      {t.checklist.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  )}
                  {t.kind === 'free'
                    ? <textarea className="input mt-3 min-h-32" value={answers[t.index] || ''} onChange={(e) => set(t.index, e.target.value)} placeholder="Viết bằng tiếng Anh…" spellCheck={false} />
                    : <input className="input mt-3" value={answers[t.index] || ''} onChange={(e) => set(t.index, e.target.value)} placeholder="Viết bằng tiếng Anh…" autoComplete="off" spellCheck={false} />}
                  {!res && (
                    <div className="mt-2 flex items-center gap-2">
                      <button className="btn-ghost !py-1.5 !text-xs" disabled={!(answers[t.index] || '').trim()} onClick={() => quickCheck(t.index)}>Kiểm tra thử câu này</button>
                      <span className="text-xs text-slate-400">(không tính điểm)</span>
                    </div>
                  )}
                  {live?.errors && <Errors r={live} />}
                  {r && (
                    <>
                      <p className="mt-2 text-sm font-semibold">Điểm câu này: {(r.frac * 10).toFixed(r.frac === 1 ? 0 : 1)}/10</p>
                      <Errors r={r} showCorrect />
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {!res && <SubmitBar done={filled} total={tasks.length} onSubmit={submit} busy={busy} />}
        <FreePractice />
      </div>
    </SkillShell>
  );
}
