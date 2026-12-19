import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApi } from '../hooks.js';
import { ChoiceQuestion, ReviewItem, SkillShell, SubmitBar } from '../components/exercise.jsx';
import { AudioButton, ResultHeader, useNotify, useResultNotifier } from '../ui.jsx';

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Đoạn văn: từ có trong bảng từ vựng được tô sáng, đưa chuột/chạm để xem nghĩa. */
function Passage({ text, glossary }) {
  const parts = useMemo(() => {
    if (!glossary?.length) return [text];
    const map = new Map(glossary.map(([w, vi]) => [w.toLowerCase(), vi]));
    const re = new RegExp(`\\b(${[...map.keys()].sort((a, b) => b.length - a.length).map(esc).join('|')})\\b`, 'gi');
    return text.split(re).map((p, i) => (i % 2 ? <mark key={i} title={map.get(p.toLowerCase())} tabIndex={0} className="cursor-help rounded bg-brand-100 px-0.5 text-inherit dark:bg-brand-900/60">{p}</mark> : p));
  }, [text, glossary]);
  return <p className="whitespace-pre-line text-lg leading-relaxed">{parts}</p>;
}

export default function Reading() {
  const { id } = useParams();
  const state = useApi(`/lessons/${id}/reading`);
  const [answers, setAnswers] = useState({});
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showVi, setShowVi] = useState(false);
  const notifyResult = useResultNotifier();
  const { toast } = useNotify();
  const d = state.data;
  const qs = d?.questions || [];
  const set = (qid, v) => setAnswers((a) => ({ ...a, [qid]: v }));
  const answered = qs.filter((q) => (answers[q.id] || '').trim()).length;

  const submit = async () => {
    setBusy(true);
    try {
      const r = await api(`/lessons/${id}/reading/submit`, { method: 'POST', body: { answers } });
      setRes(r); notifyResult(r, 'Reading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setAnswers({}); state.reload(); window.scrollTo({ top: 0 }); };

  return (
    <SkillShell id={id} skill="reading" state={state} intro="Đọc đoạn văn (đưa chuột vào từ được tô sáng để xem nghĩa), rồi trả lời câu hỏi trắc nghiệm và điền từ.">
      {d && (
        <div className="space-y-5">
          <div className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold">{d.title}</h2>
              <div className="flex gap-2">
                <AudioButton lines={d.text.replace(/\n+/g, ' ')} label="Nghe đoạn văn" slow={false} />
                <button className="btn-ghost" onClick={() => setShowVi((v) => !v)}>{showVi ? 'Ẩn' : 'Xem'} bản dịch</button>
              </div>
            </div>
            <div className="mt-3"><Passage text={d.text} glossary={d.glossary} /></div>
            {showVi && <p className="mt-3 whitespace-pre-line rounded-lg bg-brand-50 p-3 text-sm dark:bg-brand-900/30">{d.translation}</p>}
            {d.glossary?.length > 0 && (
              <div className="mt-4 border-t border-slate-200 pt-3 dark:border-ink-600">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Từ vựng trong bài</div>
                <div className="flex flex-wrap gap-2">
                  {d.glossary.map(([w, vi]) => <span key={w} className="chip bg-brand-50 text-brand-800 dark:bg-brand-900/40 dark:text-brand-100"><b>{w}</b> = {vi}</span>)}
                </div>
              </div>
            )}
          </div>

          {res ? (
            <div className="space-y-4">
              <ResultHeader res={res} onRetry={retry} lessonId={id} />
              {!res.perfect && <h2 className="pt-2 text-lg font-extrabold">Các câu cần xem lại</h2>}
              {[...res.results.map((r, i) => ({ r, i }))].sort((a, b) => Number(a.r.ok) - Number(b.r.ok)).map(({ r, i }) => <ReviewItem key={r.id} r={r} n={i + 1} />)}
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {qs.map((q, i) => q.type === 'mcq'
                  ? <ChoiceQuestion key={q.id} q={{ prompt: q.q, options: q.options }} n={i + 1} value={answers[q.id]} onChange={(v) => set(q.id, v)} />
                  : (
                    <div key={q.id} className="card">
                      <div className="flex items-start gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                        <div className="flex-1">
                          <p className="text-xs font-semibold uppercase text-slate-500">Điền từ còn thiếu</p>
                          <label htmlFor={q.id} className="mt-1 block text-lg font-semibold">{q.q}</label>
                          <input id={q.id} className="input mt-2 max-w-xs" value={answers[q.id] || ''} onChange={(e) => set(q.id, e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Gõ từ tiếng Anh…" />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              <SubmitBar done={answered} total={qs.length} onSubmit={submit} busy={busy} />
            </>
          )}
        </div>
      )}
    </SkillShell>
  );
}
