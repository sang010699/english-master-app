import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApi } from '../hooks.js';
import { ChoiceQuestion, ReviewItem, SkillShell, SubmitBar } from '../components/exercise.jsx';
import { ResultHeader, useNotify, useResultNotifier } from '../ui.jsx';

export default function Listening() {
  const { id } = useParams();
  const state = useApi(`/lessons/${id}/listening`);
  const [answers, setAnswers] = useState({});
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const notifyResult = useResultNotifier();
  const { toast } = useNotify();
  const qs = state.data?.questions || [];

  const submit = async () => {
    setBusy(true);
    try {
      const r = await api(`/lessons/${id}/listening/submit`, { method: 'POST', body: { token: state.data.token, answers } });
      setRes(r); notifyResult(r, 'Listening');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setAnswers({}); state.reload(); window.scrollTo({ top: 0 }); };

  return (
    <SkillShell id={id} skill="listening" state={state} intro="Bấm nút 🔊 để nghe (có thể nghe lại và nghe chậm nhiều lần), rồi chọn đáp án đúng. Chấm điểm tự động.">
      {res ? (
        <div className="space-y-4">
          <ResultHeader res={res} onRetry={retry} lessonId={id} />
          {res.perfect ? null : <h2 className="pt-2 text-lg font-extrabold">Các câu cần xem lại</h2>}
          {[...res.results.map((r, i) => ({ r, i }))].sort((a, b) => Number(a.r.ok) - Number(b.r.ok)).map(({ r, i }) => <ReviewItem key={r.id} r={r} n={i + 1} />)}
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {qs.map((q, i) => <ChoiceQuestion key={q.id} q={q} n={i + 1} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />)}
          </div>
          <SubmitBar done={Object.keys(answers).length} total={qs.length} onSubmit={submit} busy={busy} />
        </>
      )}
    </SkillShell>
  );
}
