// Biểu đồ SVG tự viết (không cần thư viện ngoài).
const SKILL_COLORS = { listening: '#2563eb', speaking: '#0891b2', reading: '#4f46e5', writing: '#0ea5e9', exam: '#7c3aed' };
export const skillColor = (s) => SKILL_COLORS[s] || '#2563eb';

export function Ring({ value, size = 120, stroke = 12, label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-brand-100 dark:stroke-ink-600" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" stroke="#2563eb"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, value) / 100)} style={{ transition: 'stroke-dashoffset .6s ease' }} />
      </svg>
      <div className="absolute text-center">
        <div className="text-2xl font-extrabold text-brand-700 dark:text-brand-300">{value}%</div>
        {label && <div className="text-[11px] text-slate-500">{label}</div>}
      </div>
    </div>
  );
}

export function BarChart({ data, max = 10, height = 180 }) {
  // data: [{label, value|null, color}]
  const W = 100 / data.length;
  return (
    <div>
      <div className="flex items-end gap-4" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end">
            <div className="mb-1 text-xs font-bold text-slate-600 dark:text-slate-300">{d.value === null ? '–' : d.value}</div>
            <div className="w-full max-w-[56px] rounded-t-lg transition-all duration-500" style={{ height: `${((d.value ?? 0) / max) * 100}%`, minHeight: d.value ? 4 : 2, background: d.color }} title={`${d.label}: ${d.value ?? 'chưa có'}`} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-4">
        {data.map((d) => <div key={d.label} className="flex-1 text-center text-xs font-medium text-slate-500" style={{ width: `${W}%` }}>{d.label}</div>)}
      </div>
    </div>
  );
}

export function LineChart({ points, height = 200 }) {
  // points: [{x: label, y: number, skill}]
  if (!points.length) return <div className="flex h-40 items-center justify-center text-sm text-slate-500">Chưa có dữ liệu. Hãy làm bài đầu tiên!</div>;
  const W = 600, H = height, pad = { l: 28, r: 12, t: 12, b: 24 };
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const px = (i) => pad.l + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const py = (v) => pad.t + ih - (v / 10) * ih;
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Biểu đồ điểm theo lần làm bài">
      {[0, 5, 10].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={py(v)} y2={py(v)} className="stroke-slate-200 dark:stroke-ink-600" strokeDasharray={v === 10 ? '4 4' : ''} />
          <text x={pad.l - 6} y={py(v) + 4} textAnchor="end" className="fill-slate-400" fontSize="10">{v}</text>
        </g>
      ))}
      <path d={path} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={px(i)} cy={py(p.y)} r={p.y >= 10 ? 5 : 3.5} fill={p.y >= 10 ? '#16a34a' : skillColor(p.skill)} stroke="white" strokeWidth="1.5">
          <title>{`${p.x}: ${p.y}/10`}</title>
        </circle>
      ))}
    </svg>
  );
}
