import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApi } from '../hooks.js';
import { ChoiceQuestion, ReviewItem, SubmitBar } from '../components/exercise.jsx';
import { ErrorBox, Page, ScoreBadge, Spinner, useNotify } from '../ui.jsx';

export function ExamList() {
  const { data, error, loading } = useApi('/exam');
  if (loading) return <Page><Spinner /></Page>;
  if (error) return <Page><ErrorBox error={error} /></Page>;
  return (
    <Page className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">Kiểm tra tổng hợp</h1>
        <p className="text-slate-500">Mỗi cấp độ có một bài kiểm tra 10 câu, lấy ngẫu nhiên từ các bài bạn đã hoàn thành (10/10 cả 4 kỹ năng). Đạt từ {data.exams[0]?.passScore}/10 là qua.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.exams.map((e) => (
          <div key={e.level} className={`card flex flex-col ${e.available ? '' : 'opacity-70'}`}>
            <div className="flex items-start justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 font-extrabold text-white">{e.level}</span>
              {e.available ? <ScoreBadge score={e.best} /> : <span className="text-xl">🔒</span>}
            </div>
            <h2 className="mt-2 font-bold">{e.title}</h2>
            <p className="text-xs text-slate-500">Đã hoàn thành {e.lessonsDone}/{e.lessonsTotal} bài</p>
            <div className="mt-auto pt-4">
              {e.available
                ? <Link to={`/exam/${e.level}`} className="btn-primary w-full">Làm bài kiểm tra</Link>
                : <button disabled className="btn-ghost w-full">Hoàn thành ít nhất 1 bài của cấp độ này</button>}
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

export function ExamRun() {
  const { level } = useParams();
  const state = useApi(`/exam/${level}`);
  const [answers, setAnswers] = useState({});
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const { toast, celebrate } = useNotify();
  const d = state.data;
  const qs = d?.questions || [];

  const submit = async () => {
    setBusy(true);
    try {
      const r = await api(`/exam/${level}/submit`, { method: 'POST', body: { token: d.token, answers } });
      setRes(r);
      if (r.score >= 10) celebrate({ title: 'Tuyệt đối 10/10!', text: 'Bạn trả lời đúng toàn bộ bài kiểm tra tổng hợp.' });
      else toast(r.passed ? `Đạt ${r.score}/10 – bạn đã qua bài kiểm tra!` : `Đạt ${r.score}/10 – chưa qua, hãy ôn lại và thử lần nữa.`, r.passed ? 'success' : 'info');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setAnswers({}); state.reload(); window.scrollTo({ top: 0 }); };

  return (
    <Page>
      <Link to="/exam" className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">← Danh sách bài kiểm tra</Link>
      {state.loading ? <Spinner /> : state.error ? <div className="mt-4"><ErrorBox error={state.error} back="/exam" /></div> : (
        <>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">Kiểm tra Level {d.level}: {d.title}</h1>
          <p className="text-sm text-slate-500">{qs.length} câu • lấy từ {d.lessonsIncluded}/{d.lessonsTotal} bài đã hoàn thành • đạt từ {d.passScore}/10 là qua.</p>
          <div className="mt-5 space-y-4">
            {res ? (
              <>
                <div className={`card border-2 text-center ${res.passed ? 'border-emerald-400' : 'border-amber-400'}`}>
                  <div className={`mx-auto grid h-24 w-24 place-items-center rounded-full text-3xl font-extrabold text-white ${res.passed ? 'bg-emerald-500' : 'bg-amber-500'}`}>{res.score}<span className="text-sm">/10</span></div>
                  <h2 className="mt-3 text-xl font-extrabold">{res.passed ? '🎉 Bạn đã qua bài kiểm tra!' : 'Chưa đạt – hãy ôn lại'}</h2>
                  <p className="text-sm text-slate-500">Đúng {res.correctCount}/{res.total} • Điểm cao nhất: {res.bestScore}/10</p>
                  <div className="mt-4 flex justify-center gap-2"><button className="btn-primary" onClick={retry}>🔁 Làm đề mới</button><Link className="btn-ghost" to="/history">Xem lịch sử</Link></div>
                </div>
                {[...res.results.map((r, i) => ({ r, i }))].sort((a, b) => Number(a.r.ok) - Number(b.r.ok)).map(({ r, i }) => <ReviewItem key={r.id} r={r} n={i + 1} />)}
              </>
            ) : (
              <>
                {qs.map((q, i) => <ChoiceQuestion key={q.id} q={q} n={i + 1} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />)}
                <SubmitBar done={Object.keys(answers).length} total={qs.length} onSubmit={submit} busy={busy} />
              </>
            )}
          </div>
        </>
      )}
    </Page>
  );
}
